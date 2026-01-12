import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const fixChapterContent = mutation({
  args: {
    chapterId: v.id("chapters"),
  },
  handler: async (ctx, { chapterId }) => {
    const chapter = await ctx.db.get(chapterId);
    if (!chapter) throw new Error("Chapter not found");

    // Fix the malformed JSON in content blocks
    const fixedContentBlocks = chapter.contentBlocks.map((block: any) => {
      if (block.type === "key_terms" && block.id === "15") {
        // Fix the unescaped quotes in the definition
        const fixedContent = `[{"term": "Maillard Reaction", "pronunciation": "MY-yar", "definition": "A slow browning reaction between amino acids and sugars that darkens sake over time and creates nutty, caramel, roasted, and soy-like aromas, especially at warmer storage temperatures."}, {"term": "Koshu", "pronunciation": "KOH-shoo", "definition": "A general term for long-aged sake, often several years or more, typically showing deeper color, nutty and caramelized flavors, and pronounced umami."}, {"term": "Umami", "pronunciation": "oo-MAH-mee", "definition": "The savory fifth taste associated with amino acids like glutamate; in aged sake it becomes more pronounced, contributing to depth, richness, and a long finish."}]`;
        
        return {
          ...block,
          content: fixedContent
        };
      }
      return block;
    });

    await ctx.db.patch(chapterId, {
      contentBlocks: fixedContentBlocks
    });

    return { success: true };
  },
});
