# PCTE CMI5 Example - Cybersecurity Awareness Training

A comprehensive, visually appealing cybersecurity awareness training template built with CMI5/xAPI compatibility for Learning Management System (LMS) integration.

## Features

### Training Content
- **10 Interactive Modules** covering cybersecurity fundamentals:
  1. Video Overview
  2. Introduction to Cybersecurity (CIA Triad, Defense in Depth)
  3. Phishing Attack Recognition
  4. Password Security & MFA
  5. Social Engineering Tactics
  6. Malware Prevention
  7. Safe Browsing Practices
  8. Data Protection & Privacy
  9. Incident Response
  10. Interactive Scenario + Quiz

### Interactive Elements
- **Tabbed Content** - Users must visit all tabs to proceed
- **Accordions** - Expandable content sections
- **Flip Cards** - 3D card flip interactions
- **Decision Scenarios** - Branching scenario-based learning
- **Randomized Quiz** - 5 questions from a 15-question bank

### Advanced Features

#### Video Player
- **90% Completion Requirement** - Users must watch 90% of the video before proceeding
- **No Skip-Ahead** - Prevents users from skipping past their maximum watched position
- **Visual Progress Tracking** - Separate bars for current position and max watched
- **Fallback Upload** - If no video is present, users can upload their own

#### Session Persistence
- **Progress Saved Automatically** - Uses localStorage to save:
  - Current section
  - Completed sections
  - Video watch progress
  - Tab visit history
  - Scenario progress
- **Auto-Save** - Saves every 30 seconds and on tab switch
- **Resume Capability** - Users can close the browser and return where they left off

#### Quiz Randomization
- **Random Question Selection** - 5 questions randomly selected from 15-question bank
- **Random Answer Order** - Answer choices shuffled for each attempt
- **Unlimited Retakes** - New question/answer combination each time
- **80% Passing Score** - 4 of 5 correct required

### CMI5/xAPI Integration
- Automatic LMS initialization
- xAPI statements for:
  - `initialized` - Course launched
  - `played` - Video started
  - `progressed` - Module completion
  - `passed/failed` - Quiz results with score
  - `completed` - Course completion
  - `terminated` - Course exit

## File Structure

```
PCTE_cmi5_example/
├── index.html          # Main course HTML
├── course.js           # Course logic, state management, quiz
├── cmi5.js             # CMI5/xAPI LMS integration
├── styles.css          # Cybersecurity-themed styling
├── cmi5.xml            # CMI5 course structure definition
├── README.md           # This file
├── images/
│   └── README.md       # Image requirements and guidelines
└── videos/
    └── README.md       # Video requirements and guidelines
```

## Quick Start

1. **Add Your Video**
   - Place your training video as `videos/training_video.mp4`
   - See `videos/README.md` for specifications

2. **Add Your Images**
   - Add images to the `images/` folder
   - See `images/README.md` for required filenames

3. **Test Locally**
   - Open `index.html` in a browser
   - Course works standalone without LMS

4. **Deploy to LMS**
   - Package all files as a ZIP
   - Upload to your CMI5-compatible LMS
   - The `cmi5.xml` defines the course structure

## Customization

### Changing Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --deep-ocean: #0A0F1A;      /* Background */
    --neon-cyan: #00D4FF;        /* Primary accent */
    --neon-magenta: #FF00AA;     /* Secondary accent */
    --seafoam: #00FF88;          /* Success/complete */
    --incorrect-red: #FF4757;    /* Error/wrong */
}
```

### Modifying Quiz Questions
Edit the `questionBank` array in `course.js`:
```javascript
{
    id: 1,
    text: "Your question text here?",
    choices: [
        { text: "Wrong answer", correct: false },
        { text: "Correct answer", correct: true },
        { text: "Wrong answer", correct: false },
        { text: "Wrong answer", correct: false }
    ],
    rightFeedback: "Explanation for correct answer",
    wrongFeedback: "Explanation for wrong answers"
}
```

### Adding/Removing Sections
1. Update `totalSections` in `course.js`
2. Add/remove navigation buttons in `index.html`
3. Add/remove section content in `index.html`
4. Update objectives in `cmi5.xml`

### Adjusting Video Threshold
Change the 90% requirement in `course.js`:
```javascript
// Change 90 to your desired percentage
if (maxWatchPct >= 90 && !videoWatched) {
```

Also update the visual indicator in `styles.css`:
```css
.threshold-line {
    left: 90%;  /* Match your percentage */
}
```

## Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## LMS Compatibility

Tested with CMI5-compatible LMS platforms. The course sends proper xAPI statements and handles:
- Launch parameter parsing
- Authentication token retrieval
- Statement posting to LRS
- Completion and scoring

## License

This template is provided as an example for creating CMI5-compliant training content.

## Support

For issues or questions about:
- **CMI5 Standard:** [ADL Initiative](https://adlnet.gov/projects/cmi5-specification/)
- **xAPI:** [xAPI Specification](https://xapi.com/overview/)
