export type FaqSection = {
  tag?: string;
  title: string;
  description?: string;

  questions: {
    question: string;
    response: string;
  }[];
};

export type GroupedFaqSection = {
  title: string;
  items: {
    question: string;
    response: string;
  }[];

  questions: GroupedFaqSection[];
};