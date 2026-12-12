import eventData from "../data/eventData.json";
let jsonDataReversed = [...eventData].reverse();

export type EventType = {
  time: string;
  id: number;
  name: string;
  date: string;
  location?: string;
  content: {
    title: string;
    content: string;
  }[];
  learning?: {
    title: string;
    li: string[];
  }[];
};

export const getEvent = (id: string): EventType | undefined => {
  let newid = parseInt(id);
  return jsonDataReversed.find((event: EventType) => event.id === newid + 1);
};
