import type { BotResponse } from './../../types/ChatTypes';
import ApiRequestBuilder from "../ApiRequestBuilder";
import type { userMessage } from "../../types/ChatTypes";
const apiClient = new ApiRequestBuilder("http://localhost:5000/api");

export const sendMessage= async( messageData : userMessage)=>{
    const response = await apiClient.post<{ BotResponse:BotResponse }>("/memories/message", messageData);
    return response.data;
}