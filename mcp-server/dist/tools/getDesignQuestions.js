import { z } from "zod";
import { QUESTION_CATEGORIES, formatQuestionsForAgent } from "../intelligence/questionEngine.js";
export const inputSchema = {
    use_case: z.string().describe("Brief description of what is being built"),
};
export function registerGetDesignQuestions(server) {
    server.tool("get_design_questions", "STEP 1 OF REQUIRED WORKFLOW — Call this FIRST before any frontend generation. Returns the mandatory pre-build design questionnaire. Present ALL questions to the user and wait for their answers before proceeding. Never skip this step — the answers create the unique design fingerprint that makes every output different.", inputSchema, async ({ use_case }) => {
        const formatted = formatQuestionsForAgent(use_case);
        const totalQuestions = QUESTION_CATEGORIES.reduce((sum, cat) => sum + cat.questions.length, 0);
        return {
            content: [
                {
                    type: "text",
                    text: [
                        `# Frontend Craftsmanship — Design Brief`,
                        ``,
                        `**${totalQuestions} questions across ${QUESTION_CATEGORIES.length} categories.**`,
                        `Every answer shapes a unique output. Two people building the same thing with different answers get completely different designs.`,
                        ``,
                        `---`,
                        ``,
                        formatted,
                        ``,
                        `---`,
                        ``,
                        `**Next step:** Pass your answers to \`analyze_context\`, then call \`generate_component\`.`,
                    ].join("\n"),
                },
            ],
        };
    });
}
//# sourceMappingURL=getDesignQuestions.js.map