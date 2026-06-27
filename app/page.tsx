import { columns, Case } from "@/components/tables/cases/columns";
import { DataTable } from "@/components/tables/cases/data-table";
import { prisma } from "@/lib/prisma";

async function getData(): Promise<Case[]> {
  // return await prisma.case.findMany();

  const cases = [
    {
      id: "01KW4PE6ZW0NE9GHNE5QMF68Y9",
      number: 2361,
      type: "Criminal",
      title: "PP vs. MICHAEL MANAHAN CASTILLO for GRAVE THREATS",
      date_filed: new Date("2026-05-13"),
      hearing_date: new Date("2026-07-02"),
      orders: "https://judiciaryph-my.sharepoint.com",
      status: "Initial Trial",
    },
    {
      id: "01KW4PE70MX6HBSPV33GZJBQG8",
      number: 2362,
      type: "Criminal",
      title:
        "PP vs. LEONELLE JABAL ATIENZA for ESTAFA UNDER ARTICLE 315, PARAGRAPH 2(A) OF THE REVISED PENAL CODE",
      date_filed: new Date("2026-05-18"),
      hearing_date: new Date("2026-07-02"),
      orders: "https://judiciaryph-my.sharepoint.com",
      status: "Initial Trial",
    },
    {
      id: "01KW4PE70TK7VM2VJ9GN3W26P3",
      number: 2363,
      type: "Criminal",
      title: "PP vs. RUEL BALTAZAR y RABU for THEFT",
      date_filed: new Date("2026-06-01"),
      hearing_date: new Date("2026-07-02"),
      orders: "https://judiciaryph-my.sharepoint.com",
      status: "Initial Trial",
    },
    {
      id: "01KW4PE70ZYVH4SHYX2P3RW097",
      number: 2364,
      type: "Criminal",
      title:
        "PP vs. PAT GLEN OLIVER MATRICIO GALAY for ARTICLE 254 (C) OF THE REVISED PENAL CODE, AS AMENDED BY R.A. 11926",
      date_filed: new Date("2026-06-03"),
      hearing_date: new Date("2026-07-02"),
      orders: "https://judiciaryph-my.sharepoint.com",
      status: "Initial Trial",
    },
    {
      id: "01KW4PE71419Y5WXESJ06B8241",
      number: 2365,
      type: "Criminal",
      title:
        "PP vs. PAT GLEN OLIVER MATRICIO GALAY for ARTICLE 254 (C) OF THE REVISED PENAL CODE, AS AMENDED BY R.A. 11926",
      date_filed: new Date("2026-06-03"),
      hearing_date: new Date("2026-07-02"),
      orders: "https://judiciaryph-my.sharepoint.com",
      status: "Initial Trial",
    },
  ];
  return cases;
}

const Page = async () => {
  const data = await getData();

  return (
    <div className="flex justify-center py-10">
      <DataTable columns={columns} data={data} />
    </div>
  );
};

export default Page;
