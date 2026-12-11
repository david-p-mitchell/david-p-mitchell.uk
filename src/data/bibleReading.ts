
export type Reading = {
  book: string;
  progress: number;
  lastRead: Date | string;
};
const readings : Reading[] = [
     {
         book: "Philemon",
         progress: 100,
         lastRead: "2026-06-18"
     },
     {
         book: "Jude",
         progress: 100,
         lastRead: "2026-06-19"
     },
     {
        book: "Exodus",
        progress: 3,
        lastRead: "2026-06-25"
    },
    {
        book: "Genesis",
        progress: 9,
        lastRead: "2026-07-28"
    },
    {
        book: "2 John",
        progress: 100,
        lastRead: "2026-07-31"
    },
    {
        book: "3 John",
        progress: 100,
        lastRead: "2026-07-31"
    },
    {
        book: "Psalms",
        progress: 2.4,
        lastRead: "2026-09-06"
    },
    {
        book: "Titus",
        progress: 34.8,
        lastRead: "2026-10-13",

    },
    {
        book: "Judges",
        progress: 7.4,
        lastRead: "2026-10-19"
    },
    {
        book: "Lamentations",
        progress: 14.3,
        lastRead: "2026-10-22"
    },
    {
        book: "John",
        progress: 18.9,
        lastRead: "2026-12-11"
    },
  
]

export default readings
