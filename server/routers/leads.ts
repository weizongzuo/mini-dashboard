import { leadSchema } from "@/lib/schema";
import { addLead, listLeads } from "../leadStore";
import { publicProcedure, router } from "../trpc";

export const leadsRouter = router({
  create: publicProcedure
    .input(leadSchema)
    .mutation(({ input }) => addLead(input)),

  list: publicProcedure.query(() => listLeads()),
});
