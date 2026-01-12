# 🚀 SEO Optimization Prompt for Hackathon Projects

**Fellow Kiro Hackathon participants!** 👋

I wanted to share a powerful custom prompt I created that saved me **84% of my time** on SEO optimization. If you're building a web app for the hackathon, this could be a game-changer for your project's discoverability.

## 🎯 The Problem

SEO is crucial for any web application, but it's time-consuming and easy to forget important elements:
- Meta tags and Open Graph setup
- Structured data (JSON-LD schemas)
- robots.txt and sitemap configuration
- Keyword research and content optimization
- Performance and technical SEO

Doing this manually typically takes **2-3 hours** and you'll likely miss important elements.

## ⚡ The Solution: Custom SEO Prompt

I created `@seo-optimize` - a comprehensive prompt that handles **everything** SEO-related in one go.

### 📋 What It Covers

**Complete SEO Checklist:**
- ✅ Meta tags (title, description, Open Graph, Twitter Cards)
- ✅ Structured data schemas (Organization, WebSite, Product, etc.)
- ✅ robots.txt and XML sitemap generation
- ✅ Keyword research with primary/secondary/long-tail keywords
- ✅ Technical SEO (Core Web Vitals, mobile responsiveness)
- ✅ Rich snippets configuration
- ✅ Performance optimization recommendations

**Ready-to-Use Code:**
- Complete Next.js metadata configuration
- JSON-LD structured data components
- Sitemap generation code
- robots.txt template
- Page-specific metadata examples

## 🛠️ How It Works

### 1. **Comprehensive Analysis**
The prompt analyzes your current app structure and identifies SEO opportunities across all routes and components.

### 2. **Targeted Keywords**
Automatically suggests primary, secondary, and long-tail keywords based on your app's purpose and target audience.

### 3. **Implementation Code**
Provides complete, copy-paste code for:
```typescript
// Example: Root metadata configuration
export const metadata: Metadata = {
  title: {
    default: "Your App - AI-Powered [Your Domain]",
    template: "%s | Your App"
  },
  description: "Compelling description with keywords...",
  keywords: ["keyword1", "keyword2", "keyword3"],
  // ... complete configuration
}
```

### 4. **Structured Data**
Generates JSON-LD schemas for rich snippets:
```typescript
// Organization schema for knowledge panels
// WebSite schema with search functionality
// Product schemas for catalog items
// And more...
```

## 📊 Real Results

**Time Investment:**
- **Manual SEO setup**: 2-3 hours
- **With @seo-optimize**: 12 minutes
- **Time saved**: 84%

**What I Got:**
- Complete meta tag optimization
- 4 structured data schemas
- robots.txt and sitemap configuration
- 15+ target keywords identified
- Performance optimization checklist
- Monitoring and analytics setup guide

## 🎯 Perfect for Hackathon Projects

**Why This Matters for Scoring:**
- **Technical Implementation (30%)**: Shows attention to production-ready details
- **Innovation (20%)**: Demonstrates systematic approach to optimization
- **Completeness (20%)**: Professional-grade SEO implementation
- **Presentation (10%)**: Better discoverability for judges and users

**Hackathon-Specific Benefits:**
- Makes your project more discoverable
- Shows production-ready thinking
- Demonstrates comprehensive technical skills
- Saves time for core feature development

## 🚀 How to Use It

### 1. **Create the Prompt**
Save this as `.kiro/prompts/seo-optimize.md` in your project:

```markdown
# SEO Optimization Prompt

Optimize [Your App Name] for Google search rankings using SEO best practices.

## Instructions
You are an SEO expert specializing in Next.js applications. 
Analyze the current state and implement comprehensive SEO optimization.

[Include the full checklist and implementation templates]
```

### 2. **Run the Optimization**
```bash
@seo-optimize
```

### 3. **Get Complete Implementation**
The prompt will analyze your app and provide:
- Complete metadata configuration
- Structured data components
- robots.txt and sitemap
- Keyword strategy
- Performance recommendations

## 💡 Pro Tips

**Customize for Your Domain:**
- Replace "sake discovery" with your app's focus
- Adjust schemas based on your content type
- Modify keywords for your target audience

**Hackathon Optimization:**
- Run this early in development
- Use it to identify content gaps
- Leverage for demo presentation
- Show judges your production-ready approach

## 🎁 Want the Full Prompt?

The complete prompt is **500+ lines** with:
- Detailed checklists
- Code templates for Next.js
- Keyword research framework
- Performance optimization guide
- Monitoring setup instructions

**Available in my Sakécosm project**: `.kiro/prompts/seo-optimize.md`

## 🏆 Results in My Hackathon Project

Using this prompt on **Sakécosm** (my AI sake discovery platform):
- ✅ Complete SEO optimization in 12 minutes
- ✅ 15+ target keywords identified and implemented
- ✅ 4 structured data schemas for rich snippets
- ✅ Professional-grade technical SEO
- ✅ Ready for Google Search Console

## 🤝 Share Your Results!

If you use this prompt, I'd love to hear:
- How much time it saved you
- What SEO improvements you discovered
- Any customizations you made for your domain

**Let's help each other build better hackathon projects!** 🚀

---

**Building with Kiro CLI?** This is exactly the kind of workflow optimization that demonstrates extensive Kiro usage for maximum hackathon scoring. Custom prompts like this show systematic development practices and significant productivity gains.

**Questions?** Drop them below - happy to help fellow participants optimize their projects! 

#KiroHackathon #SEO #NextJS #WebDev #Productivity
