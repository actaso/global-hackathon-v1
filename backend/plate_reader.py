"""
License Plate Recognition using EasyOCR
"""
import cv2
import numpy as np
from typing import Optional, Tuple, List
import re
import easyocr


class PlateReader:
    """Detects and reads license plates from vehicle images"""
    
    def __init__(self, languages=['en'], gpu=False):
        """
        Initialize EasyOCR reader
        
        Args:
            languages: List of languages for OCR (default: English)
            gpu: Use GPU acceleration if available
        """
        print("Loading EasyOCR model for license plate recognition...")
        self.reader = easyocr.Reader(languages, gpu=gpu, verbose=False)
        print("EasyOCR loaded successfully")
        
        # Plate patterns for different regions
        self.patterns = {
            'standard': r'[A-Z]{2}[\s-]?\d{2}[\s-]?[A-Z]{2}[\s-]?\d{4}',  # DL-07-AB-1234
            'us': r'[A-Z0-9]{2,7}',  # ABC1234
            'general': r'[A-Z]{1,3}[\s-]?\d{2,4}[\s-]?[A-Z0-9]{1,4}',  # Various formats
        }
        
    def extract_vehicle_crop(self, frame: np.ndarray, bbox: List[float], 
                            padding: float = 0.1) -> Optional[np.ndarray]:
        """
        Extract vehicle region from frame with padding
        
        Args:
            frame: Input frame
            bbox: Bounding box [x1, y1, x2, y2]
            padding: Padding ratio around bbox
            
        Returns:
            Cropped vehicle image or None
        """
        try:
            h, w = frame.shape[:2]
            x1, y1, x2, y2 = [int(v) for v in bbox]
            
            # Calculate dimensions
            width = x2 - x1
            height = y2 - y1
            
            # Add padding
            pad_w = int(width * padding)
            pad_h = int(height * padding)
            
            # Expand bbox with padding
            x1 = max(0, x1 - pad_w)
            y1 = max(0, y1 - pad_h)
            x2 = min(w, x2 + pad_w)
            y2 = min(h, y2 + pad_h)
            
            # Extract crop
            crop = frame[y1:y2, x1:x2]
            
            if crop.size == 0:
                return None
                
            return crop
            
        except Exception as e:
            print(f"Error extracting crop: {e}")
            return None
    
    def preprocess_for_ocr(self, image: np.ndarray) -> np.ndarray:
        """
        Preprocess image for better OCR results
        
        Args:
            image: Input image
            
        Returns:
            Preprocessed image
        """
        # Convert to grayscale
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        
        # Apply bilateral filter to reduce noise while keeping edges sharp
        denoised = cv2.bilateralFilter(gray, 11, 17, 17)
        
        # Apply adaptive thresholding
        thresh = cv2.adaptiveThreshold(
            denoised, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, 
            cv2.THRESH_BINARY, 11, 2
        )
        
        # Optionally apply morphological operations
        kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (3, 3))
        morph = cv2.morphologyEx(thresh, cv2.MORPH_CLOSE, kernel)
        
        return morph
    
    def clean_plate_text(self, text: str) -> str:
        """
        Clean and format OCR text to standard plate format
        
        Args:
            text: Raw OCR text
            
        Returns:
            Cleaned plate number
        """
        # Remove special characters except letters, numbers, spaces, and hyphens
        text = re.sub(r'[^A-Z0-9\s-]', '', text.upper())
        
        # Remove extra whitespace
        text = ' '.join(text.split())
        
        # Common OCR mistakes
        replacements = {
            'O': '0',  # Letter O to number 0 in numeric positions
            'I': '1',  # Letter I to number 1 in numeric positions
            'S': '5',  # Sometimes S looks like 5
            'B': '8',  # Sometimes B looks like 8
        }
        
        # Smart replacement based on context
        # If surrounded by numbers, apply replacements
        parts = text.split()
        cleaned_parts = []
        
        for part in parts:
            # If part contains both letters and numbers, it's likely a plate segment
            if re.search(r'[A-Z]', part) and re.search(r'\d', part):
                # Apply smart replacements
                cleaned = part
                for old, new in replacements.items():
                    # Replace in numeric contexts
                    cleaned = re.sub(f'{old}(?=\\d)', new, cleaned)
                    cleaned = re.sub(f'(?<=\\d){old}', new, cleaned)
                cleaned_parts.append(cleaned)
            else:
                cleaned_parts.append(part)
        
        return ''.join(cleaned_parts).strip()
    
    def validate_plate(self, text: str) -> bool:
        """
        Validate if text looks like a valid license plate
        
        Args:
            text: Candidate plate text
            
        Returns:
            True if valid plate format
        """
        if not text or len(text) < 2:
            return False
        
        # Remove spaces for validation
        compact = text.replace(' ', '').replace('-', '')
        
        # Must have at least 2 characters
        if len(compact) < 2:
            return False
        
        # Must have at least one letter or one number
        has_letter = bool(re.search(r'[A-Z]', compact))
        has_number = bool(re.search(r'\d', compact))
        
        if not (has_letter or has_number):
            return False
        
        # Check against known patterns
        for pattern_name, pattern in self.patterns.items():
            if re.search(pattern, text):
                return True
        
        # If 4-10 characters with mix of letters/numbers, likely valid
        if 4 <= len(compact) <= 10 and has_letter and has_number:
            return True
        
        return False
    
    def read_plate(self, frame: np.ndarray, bbox: List[float], 
                   confidence_threshold: float = 0.3) -> Optional[str]:
        """
        Read license plate from vehicle region
        
        Args:
            frame: Full frame image
            bbox: Vehicle bounding box [x1, y1, x2, y2]
            confidence_threshold: Minimum OCR confidence
            
        Returns:
            Plate number or None if not detected
        """
        try:
            # Extract vehicle crop
            vehicle_crop = self.extract_vehicle_crop(frame, bbox)
            
            if vehicle_crop is None:
                return None
            
            # Skip if crop too small
            if vehicle_crop.shape[0] < 30 or vehicle_crop.shape[1] < 30:
                return None
            
            # Try OCR on original crop
            results = self.reader.readtext(vehicle_crop, detail=1)
            
            # Also try on preprocessed version
            preprocessed = self.preprocess_for_ocr(vehicle_crop)
            preprocessed_rgb = cv2.cvtColor(preprocessed, cv2.COLOR_GRAY2RGB)
            results_preprocessed = self.reader.readtext(preprocessed_rgb, detail=1)
            
            # Combine results
            all_results = results + results_preprocessed
            
            # Filter and sort by confidence
            candidates = []
            for (bbox_ocr, text, conf) in all_results:
                if conf >= confidence_threshold:
                    cleaned = self.clean_plate_text(text)
                    if self.validate_plate(cleaned):
                        candidates.append((cleaned, conf))
            
            if not candidates:
                return None
            
            # Sort by confidence and return best
            candidates.sort(key=lambda x: x[1], reverse=True)
            best_plate = candidates[0][0]
            
            # Format plate nicely
            formatted_plate = self.format_plate(best_plate)
            
            return formatted_plate
            
        except Exception as e:
            print(f"Error reading plate: {e}")
            return None
    
    def format_plate(self, plate: str) -> str:
        """
        Format plate number for display
        
        Args:
            plate: Raw plate text
            
        Returns:
            Formatted plate
        """
        # Remove all spaces and hyphens
        compact = plate.replace(' ', '').replace('-', '')
        
        # Try to match standard format: DL-07-AB-1234
        match = re.match(r'([A-Z]{2})(\d{2})([A-Z]{2})(\d{4})', compact)
        if match:
            return f"{match.group(1)}-{match.group(2)}-{match.group(3)}-{match.group(4)}"
        
        # Try format: ABC-1234
        match = re.match(r'([A-Z]{2,3})(\d{3,4})', compact)
        if match:
            return f"{match.group(1)}-{match.group(2)}"
        
        # Try format: AB-1234
        match = re.match(r'([A-Z]{2})(\d{4})', compact)
        if match:
            return f"{match.group(1)}-{match.group(2)}"
        
        # Default: return as is
        return compact
    
    def generate_mock_plate(self, track_id: int) -> str:
        """
        Generate a realistic mock plate for testing/fallback
        
        Args:
            track_id: Track ID
            
        Returns:
            Mock plate number
        """
        # Generate realistic-looking plates
        states = ['DL', 'MP', 'HR', 'UP', 'MH', 'KA', 'TN', 'AP', 'WB', 'GJ']
        districts = ['07', '09', '12', '01', '02', '05', '11', '03', '04', '08']
        
        state = states[track_id % len(states)]
        district = districts[(track_id // len(states)) % len(districts)]
        letters = chr(65 + (track_id % 26)) + chr(65 + ((track_id // 26) % 26))
        number = f"{(1000 + track_id) % 10000:04d}"
        
        return f"{state}-{district}-{letters}-{number}"


# Singleton instance
_plate_reader_instance = None


def get_plate_reader(gpu=False) -> PlateReader:
    """Get or create PlateReader singleton"""
    global _plate_reader_instance
    
    if _plate_reader_instance is None:
        _plate_reader_instance = PlateReader(languages=['en'], gpu=gpu)
    
    return _plate_reader_instance

