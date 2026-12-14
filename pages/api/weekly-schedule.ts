// Next.js API route support: https://nextjs.org/docs/api-routes/introduction

// import rateLimit from "express-rate-limit";

import { logRequest } from "./middleware";
import BellType from "schema/master-schedules";
import { Schedule, Block } from "schema/schema";

// const limiter = rateLimit({
//     windowMs: 15 * 60 * 1000, // 15 minutes
//     max: 20, // limit each IP to 100 requests per windowMs
//     message: "Too many requests from this IP, please try again after 15 minutes"
// });

/*
IMPORTANT IF FILLING OUT THE JSON
scheduleType, days, day, and testing will NEVER BE null.

bell name is: scheduletype_schedule
scheduletype: regular, conference, homeroom

see api/master-schedules.ts for all bell schedules

if there is school but no block make the block: 'N/A'

if there is no school make the bell & block to null.
*/

const WEEKLY_SCHEDULE: Schedule = {
  scheduleType: "week",
  days: [
    {
      day: "December 14, 2026",
      bell: BellType.REGULAR,
      block: Block.A,
      testing: "Science Testing",
      announcement: null,
    },

    {
      day: "December 15, 2026",
      bell: BellType.REGULAR,
      block: Block.B1,
      testing: "Science & CS Testing",
      announcement: null,
    },

    {
      day: "December 16, 2026",
      bell: BellType.CONFERENCE,
      block: Block.A1,
      testing: "WL, ELA & Health Testing",
      announcement: null,
    },

    {
      day: "December 17, 2026",
      bell: BellType.REGULAR,
      block: Block.B2,
      testing: "Math, Music & Art Testing",
      announcement: "MP2 Report Cards",
    },

    {
      day: "December 18, 2026",
      bell: BellType.REGULAR,
      block: Block.A2,
      testing: "Social Studies & Technology Testing",
      announcement: null,
    },
  ],
};

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "public, max-age=3600");
  res.status(200).json(WEEKLY_SCHEDULE);
}
