export type userMessage ={
    // role: "user" | "bot";
    message: string;
    // date:Date;
    userId:string;
    isUser:boolean;
}
export type BotResponse = {
  reply: string;
  extractedMemory: {
    title: string;
    date: string;
    people: string[];
    location: string;
    emotion: string;
    tags: string[];
    summary: string;
    wilSave: boolean;
  };
  memoryExtracted: boolean;
  isComplete: boolean;
};
