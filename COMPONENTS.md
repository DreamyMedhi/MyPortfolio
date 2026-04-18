# Modular Components Architecture

## Overview

The portfolio has been refactored into reusable, modular components that accept props instead of hardcoding data. This makes it easy to maintain, extend, and reuse components across different parts of the application.

## Reusable Components

### 1. **SectionHeader**

Used for section titles throughout the app.

**Props:**

- `title` (string) - The section title text

**Usage:**

```jsx
<SectionHeader title="Featured Projects" />
```

---

### 2. **StatCard**

Displays statistics with animated numbers and labels.

**Props:**

- `value` (string) - The statistic value (e.g., "2.5+", "10+")
- `label` (string) - The label for the statistic
- `delay` (number, optional) - Animation delay in seconds

**Usage:**

```jsx
<StatCard value="2.5+" label="Years Experience" delay={0.1} />
```

---

### 3. **SkillCard**

Displays a category of skills with tags.

**Props:**

- `title` (string) - Category title (e.g., "Frontend")
- `color` (string) - Tailwind gradient class (e.g., "from-cyan-400 to-blue-600")
- `skills` (array) - Array of skill names
- `delay` (number, optional) - Animation delay

**Usage:**

```jsx
<SkillCard
  title="Frontend"
  color="from-cyan-400 to-blue-600"
  skills={["React.js", "TypeScript", "Tailwind CSS"]}
  delay={0}
/>
```

---

### 4. **ExperienceCard**

Displays work experience with highlights.

**Props:**

- `role` (string) - Job title
- `company` (string) - Company name
- `period` (string) - Employment period
- `location` (string) - Work location
- `highlights` (array) - Array of achievement strings
- `delay` (number, optional) - Animation delay

**Usage:**

```jsx
<ExperienceCard
  role="Frontend Developer"
  company="BoldTek India"
  period="Oct 2024 - Present"
  location="Remote"
  highlights={["Built CRM", "Enhanced UI"]}
  delay={0.1}
/>
```

---

### 5. **ProjectCard**

Displays project information with tech stack and features.

**Props:**

- `title` (string) - Project name
- `description` (string) - Project description
- `tech` (array) - Array of technology names
- `category` (string) - Project category
- `highlights` (array) - Key features/highlights
- `image` (string) - Emoji or icon for the project
- `delay` (number, optional) - Animation delay

**Usage:**

```jsx
<ProjectCard
  title="E-commerce Platform"
  description="Full-stack shop"
  tech={["React", "Node.js", "MongoDB"]}
  category="Full Stack"
  highlights={["Payment Integration", "Responsive"]}
  image="🛍️"
  delay={0.1}
/>
```

---

### 6. **CertificationCard**

Displays certifications or education entries.

**Props:**

- `title` (string) - Certification/Degree title
- `provider` (string) - Provider or school name
- `skills` (array) - Related skills/subjects
- `icon` (string) - Emoji icon
- `delay` (number, optional) - Animation delay
- `isCertification` (boolean, optional) - Determines styling (default: true)

**Usage:**

```jsx
<CertificationCard
  title="Product Management: Building a Strategy"
  provider="LinkedIn Learning"
  skills={["Product Strategy", "Market Analysis"]}
  icon="📋"
  delay={0}
  isCertification={true}
/>
```

---

### 7. **ContactMethodCard**

Displays a contact method with icon and link.

**Props:**

- `icon` (React Component) - Lucide React icon component
- `label` (string) - Contact method label
- `value` (string) - Display value
- `href` (string) - Link destination
- `color` (string) - Tailwind color class
- `delay` (number, optional) - Animation delay

**Usage:**

```jsx
<ContactMethodCard
  icon={Mail}
  label="Email"
  value="contact@example.com"
  href="mailto:contact@example.com"
  color="text-cyan-400"
  delay={0}
/>
```

---

### 8. **FormInput**

Reusable form input field (text or textarea).

**Props:**

- `label` (string) - Field label
- `name` (string) - Input name attribute
- `type` (string, optional) - Input type (default: "text")
- `value` (string) - Current value
- `onChange` (function) - Change handler
- `placeholder` (string) - Placeholder text
- `required` (boolean, optional) - Is field required
- `isTextarea` (boolean, optional) - Render as textarea

**Usage:**

```jsx
<FormInput
  label="Your Name"
  name="name"
  value={formData.name}
  onChange={handleChange}
  placeholder="John Doe"
  required
/>
```

---

### 9. **ContactInfoItem**

Displays contact information with icon.

**Props:**

- `icon` (React Component) - Lucide React icon
- `label` (string) - Item label
- `value` (string) - Display value
- `href` (string, optional) - Link destination
- `isLink` (boolean, optional) - Make it clickable

**Usage:**

```jsx
<ContactInfoItem
  icon={Phone}
  label="Phone"
  value="+91-1234567890"
  href="tel:+91-1234567890"
  isLink={true}
/>
```

---

## Page Components

### Main Components (Using Reusable Subcomponents)

1. **About** - Uses SectionHeader, StatCard
2. **Skills** - Uses SectionHeader, SkillCard
3. **Experience** - Uses SectionHeader, ExperienceCard, StatCard
4. **Projects** - Uses SectionHeader, ProjectCard
5. **Certifications** - Uses SectionHeader, CertificationCard
6. **Contact** - Uses SectionHeader, ContactMethodCard, FormInput

---

## Adding New Items

### Example: Adding a New Skill Category

```jsx
// In Skills.jsx
const skillCategories = [
  // ... existing categories
  {
    title: "DevOps",
    color: "from-green-400 to-teal-600",
    skills: ["Docker", "Kubernetes", "CI/CD"],
  },
];

// The component maps through and renders automatically:
{
  skillCategories.map((category, index) => (
    <SkillCard
      key={index}
      title={category.title}
      color={category.color}
      skills={category.skills}
      delay={index * 0.1}
    />
  ));
}
```

### Example: Adding a New Project

```jsx
// In Projects.jsx
const projects = [
  // ... existing projects
  {
    title: "New Project",
    description: "Project description",
    tech: ["Tech1", "Tech2"],
    category: "Category",
    highlights: ["Feature 1", "Feature 2"],
    image: "📱",
  },
];

// Renders automatically
```

---

## Benefits of This Architecture

✅ **DRY (Don't Repeat Yourself)** - No duplicate card logic
✅ **Easy to Maintain** - Changes in one component affect all uses
✅ **Scalable** - Add new items by just updating the data array
✅ **Reusable** - Components can be used anywhere
✅ **Type-Safe** - Clear prop interfaces
✅ **Consistent** - All cards use the same styling and animations
✅ **Easy Testing** - Components are isolated and testable

---

## Component Imports

Instead of importing components individually:

```jsx
import SectionHeader from "./SectionHeader";
import StatCard from "./StatCard";
// ...
```

You can use the barrel export:

```jsx
import { SectionHeader, StatCard, ProjectCard } from "./components";
```

---

## Styling

All components use:

- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Glass-effect** utility class for frosted glass look
- **Gradient text** for titles

---

## Future Enhancements

- [ ] Add TypeScript interfaces for prop validation
- [ ] Add StoryBook for component documentation
- [ ] Create dark/light mode toggle
- [ ] Add more reusable components (buttons, modals, tooltips)
- [ ] Create a component library package

---

## Quick Reference

| Component         | Purpose            | Typical Props             |
| ----------------- | ------------------ | ------------------------- |
| SectionHeader     | Section titles     | title                     |
| StatCard          | Statistics display | value, label              |
| SkillCard         | Skill categories   | title, color, skills      |
| ExperienceCard    | Work experience    | role, company, highlights |
| ProjectCard       | Project showcase   | title, description, tech  |
| CertificationCard | Certs/education    | title, provider, skills   |
| ContactMethodCard | Contact links      | icon, label, href         |
| FormInput         | Form fields        | label, name, type         |
| ContactInfoItem   | Contact info       | icon, value, href         |
