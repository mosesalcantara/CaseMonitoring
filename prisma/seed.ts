import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/generated/prisma/client";

const adapter = new PrismaMariaDb({
  host: process.env.DATABASE_HOST,
  user: process.env.DATABASE_USER,
  password: process.env.DATABASE_PASSWORD,
  database: process.env.DATABASE_NAME,
  connectionLimit: 5,
});
const prisma = new PrismaClient({ adapter });

const cases = [
	{
		number: 2361,
		type: "Criminal",
		title: "PP vs. MICHAEL MANAHAN CASTILLO for GRAVE THREATS",
		date_filed: "2026-05-13T00:00:00.000Z",
		hearing_date: "2026-07-02T00:00:00.000Z",
		orders: "https://judiciaryph-my.sharepoint.com/",
		status: "Initial Trial",
	},
	{
		number: 2362,
		type: "Criminal",
		title: "PP vs. LEONELLE JABAL ATIENZA for ESTAFA UNDER ARTICLE 315, PARAGRAPH 2(A) OF THE REVISED PENAL CODE",
		date_filed: "2026-05-18T00:00:00.000Z",
		hearing_date: "2026-07-02T00:00:00.000Z",
		orders: "https://judiciaryph-my.sharepoint.com/",
		status: "Initial Trial",
	},
	{
		number: 2363,
		type: "Criminal",
		title: "PP vs. RUEL BALTAZAR y RABU for THEFT",
		date_filed: "2026-06-01T00:00:00.000Z",
		hearing_date: "2026-07-02T00:00:00.000Z",
		orders: "https://judiciaryph-my.sharepoint.com/",
		status: "Initial Trial",
	},
	{
		number: 2364,
		type: "Criminal",
		title: "PP vs. PAT GLEN OLIVER MATRICIO GALAY for ARTICLE 254 (C) OF THE REVISED PENAL CODE, AS AMENDED BY R.A. 11926",
		date_filed: "2026-06-03T00:00:00.000Z",
		hearing_date: "2026-07-02T00:00:00.000Z",
		orders: "https://judiciaryph-my.sharepoint.com/",
		status: "Initial Trial",
	},
	{
		number: 2365,
		type: "Criminal",
		title: "PP vs. PAT GLEN OLIVER MATRICIO GALAY for ARTICLE 254 (C) OF THE REVISED PENAL CODE, AS AMENDED BY R.A. 11926",
		date_filed: "2026-06-03T00:00:00.000Z",
		hearing_date: "2026-07-02T00:00:00.000Z",
		orders: "https://judiciaryph-my.sharepoint.com/",
		status: "Initial Trial",
	},
]

async function main() {
    for (const cas of cases) {
        await prisma.case.create({data: cas})
    }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });