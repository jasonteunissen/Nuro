# Nuro - Neurodiversity Spider Chart Visualization

A web-based tool for visualizing neurodiversity characteristics using interactive spider/radar charts.

## Features

- **Configurable Characteristics**: 10 predefined neurodiversity traits with detailed tooltips
- **Profile Management**: Create and manage multiple individual profiles
- **Spider Chart Visualization**: CSS-based radar charts for data visualization
- **Team Analysis**: Compare multiple profiles for team insights
- **Data Export/Import**: Copy/paste CSV format for easy sharing
- **Local Storage**: Automatic saving of profiles in browser

## Getting Started

### Quick Start with GitHub Copilot
If you're using GitHub Copilot in VS Code:
1. Simply say "hi" in the chat - Copilot will automatically start the local server and open the application at `http://localhost:8000`

### Manual Start
1. Start a local HTTP server in the project directory:
   ```bash
   python -m http.server 8000
   ```
2. Open `http://localhost:8000` in your web browser
3. Create a new profile using the "Profile Management" section
4. Rate characteristics on a 1-5 scale
5. View the spider chart visualization
6. Export data as CSV or import shared profiles

## Usage

### Creating Profiles
1. Enter a name in the "Profile Name" field
2. Click "Create Profile"
3. Select the profile to begin rating

### Rating Characteristics
1. Select a profile from the list
2. Use the rating form to score each characteristic (1-5)
3. Hover over characteristic names for detailed tooltips
4. Click "Save Ratings" to store the data

### Team Analysis
1. Use checkboxes in "Team Analysis" to select multiple profiles
2. Click "Show Team View" to overlay profiles
3. Identify team strengths and gaps

### Data Management
- **Export**: Click "Copy Data" to get CSV format in clipboard
- **Import**: Paste CSV data in the textarea and click "Import Data"

## CSV Format

```csv
Name,Focus & Attention,Social Communication,Sensory Processing,Executive Function,Pattern Recognition,Detail Orientation,Creative Thinking,Routine & Structure,Emotional Regulation,Information Processing
John Doe,4,2,5,3,4,5,2,3,4,3
Jane Smith,3,4,2,4,5,3,4,2,3,4
```

## Development

The project uses vanilla HTML, CSS, and JavaScript with no external dependencies.

### File Structure
```
/Nuro
├── index.html              # Main application
├── styles.css              # Styling and CSS variables
├── script.js               # Application logic
├── config.json             # Scale and metadata configuration
├── characteristics/        # Individual characteristic definitions
│   ├── focus-attention.json
│   ├── social-communication.json
│   └── ...
└── README.md
```

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

Open source - feel free to modify and distribute.