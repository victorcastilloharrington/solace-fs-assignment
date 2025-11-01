import { sql } from "drizzle-orm";
import {
  pgTable,
  integer,
  text,
  jsonb,
  serial,
  timestamp,
  bigint,
  index,
} from "drizzle-orm/pg-core";

const advocates = pgTable(
  "advocates",
  {
    id: serial("id").primaryKey(),
    firstName: text("first_name").notNull(),
    lastName: text("last_name").notNull(),
    city: text("city").notNull(),
    degree: text("degree").notNull(),
    specialties: jsonb("payload").default([]).notNull(),
    yearsOfExperience: integer("years_of_experience").notNull(),
    phoneNumber: bigint("phone_number", { mode: "number" }).notNull(),
    createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`),
  },
  (table) => [
    index("advocates_fulltext_idx").using(
      "gin",
      sql`(to_tsvector('simple', ${table.firstName}) ||
        to_tsvector('simple', ${table.lastName}) ||
        to_tsvector('simple', ${table.degree}) ||
        to_tsvector('simple', ${table.city})
    )`
    ),
    index("advocates_yoe_idx").on(table.yearsOfExperience),
    index("advocates_phone_idx").on(table.phoneNumber),
  ]
);

export { advocates };
