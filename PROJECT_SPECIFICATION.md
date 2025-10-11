# Project Specification

## Project Name
Nuro - Neurodiversity Spider Chart Visualization

## Project Overview
A simple web-based tool to visualize and compare neurodiverse characteristics using spider/radar charts. The application allows users to define characteristics, manage multiple profiles, and visualize data in an interactive chart format.

## Goals and Objectives
- Create an intuitive spider chart visualization for neurodiversity characteristics
- Allow easy configuration of characteristics and rating scales
- Enable multiple person profiles with CSV data export/import
- Provide a simple, accessible interface for data entry and visualization

## Technology Stack
- **Frontend**: HTML, CSS, JavaScript (vanilla)
- **Data Storage**: Local storage + copy/paste text export/import
- **Charting**: Pure CSS with transforms and CSS variables
- **Configuration**: JSON config file

## Key Features
1. **Configurable Characteristics**: Define custom neurodiversity traits/characteristics
2. **Adjustable Scale**: Set number of rating steps (e.g., 1-5, 1-10)
3. **Multiple Profiles**: Create and manage different people's profiles
4. **Spider Chart Visualization**: Interactive radar chart display
5. **Text Data Management**: Copy/paste CSV-formatted text for easy sharing
6. **Profile Comparison**: Option to overlay multiple profiles on one chart
7. **Team Analysis**: Visualize team strengths/weaknesses with aggregate views
8. **Profile Groups**: Organize profiles into teams or groups for analysis

## User Stories
- As a user, I want to configure the characteristics being measured so I can customize the assessment
- As a user, I want to set the rating scale (number of steps) so I can choose appropriate granularity
- As a user, I want to create new person profiles so I can track multiple individuals
- As a user, I want to rate each characteristic for a person so I can build their profile
- As a user, I want to copy profile data as text so I can easily share or backup profiles
- As a user, I want to paste profile data from text so I can quickly import shared profiles
- As a user, I want to visualize the profile as a spider chart so I can understand the pattern
- As a user, I want to compare multiple profiles so I can see differences and similarities
- **As a team lead, I want to overlay multiple team member profiles so I can identify collective strengths and gaps**
- **As a manager, I want to see team aggregate data (min/max/average) so I can understand team capabilities**
- **As a user, I want to group profiles into teams so I can analyze different team compositions**
- **As a user, I want to copy team analysis data so I can share insights with stakeholders**

## Team Analysis Features
- **Multi-Profile Overlay**: Display up to 8 profiles simultaneously with distinct colors/patterns
- **Team Aggregation**: Show min, max, average, and range for each characteristic across selected profiles
- **Strength/Weakness Identification**: Highlight characteristics where team scores high/low
- **Team Composition Analysis**: Compare different team combinations
- **Visual Indicators**: Color coding for team strengths (green) and gaps (red/orange)

## Technical Requirements
- **Performance**: Fast loading, smooth interactions for up to 20 characteristics and 50 profiles
- **Accessibility**: Keyboard navigation, screen reader friendly, color-blind safe palette
- **Data Persistence**: Local storage + copy/paste text backup/restore capability
- **Browser Compatibility**: Modern browsers (Chrome, Firefox, Safari, Edge)

## Clarification Questions
1. **Characteristics**: Do you have specific neurodiversity characteristics in mind, or should this be completely configurable?
2. **Rating Scale**: What's your preferred default scale? (1-5, 1-10, or other?)
3. **Data Validation**: Should there be any validation on the ratings (required fields, ranges)?
4. **Chart Styling**: Any preferences for colors, styling, or chart appearance?
5. **Profile Management**: Should profiles be deletable/editable after creation?
6. **Text Format**: Should the copy/paste format be CSV, JSON, or a custom format for readability?

## Project Structure
```
/Nuro
├── index.html          # Main application page
├── styles.css          # Styling
├── script.js          # Main application logic
├── config.json        # Characteristics and scale configuration
└── README.md          # Documentation
```

## Development Phases
1. **Phase 1**: Basic HTML structure, config file setup, CSS spider chart
2. **Phase 2**: Profile creation, data entry forms, local storage
3. **Phase 3**: Copy/paste text import/export, data visualization
4. **Phase 4**: Profile comparison, polish, and accessibility improvements

## Success Criteria
- [ ] Can configure characteristics via config file
- [ ] Can create and manage multiple person profiles
- [ ] Data displays correctly in spider chart format
- [ ] Copy/paste text export/import works reliably
- [ ] Application runs smoothly in target browsers
- [ ] Interface is intuitive and accessible