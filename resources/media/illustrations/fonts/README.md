# Material Icons Setup

This directory contains self-hosted Material Icons font files for offline use in illustrations.

## Files

- `MaterialIconsRound.woff2` - The rounded variant of Material Icons (recommended for illustrations)
- `material-icons.css` - CSS setup for using Material Icons

## Usage in HTML Illustrations

### Option 1: Embed via `<style>` (Recommended)

Add this to your `<style>` block:

```css
@font-face {
  font-family: 'Material Icons Round';
  font-style: normal;
  font-weight: 400;
  font-display: block;
  src: url('../fonts/MaterialIconsRound.woff2') format('woff2');
}

.material-icon {
  font-family: 'Material Icons Round';
  font-weight: normal;
  font-style: normal;
  font-size: 24px;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  display: inline-block;
  white-space: nowrap;
  word-wrap: normal;
  direction: ltr;
  -webkit-font-feature-settings: 'liga';
  font-feature-settings: 'liga';
  -webkit-font-smoothing: antialiased;
}
```

Then use icons like this:

```html
<span class="material-icon">home</span>
<span class="material-icon">sensors</span>
<span class="material-icon">analytics</span>
```

### Option 2: Link CSS file

```html
<link rel="stylesheet" href="../fonts/material-icons.css">
```

## Icon Reference for Digital Twin Concepts

| Concept | Material Icon | Usage |
|---------|---------------|-------|
| Building / Physical | `home` or `domain` | Physical asset representation |
| Virtual / Digital | `computer` or `dashboard` | Digital twin representation |
| Sensor | `sensors` | Data collection / monitoring |
| Data Flow | `sync_alt` | Bidirectional data flow |
| Analytics | `analytics` | Insights and analysis |
| Temperature | `thermostat` | Temperature sensing |
| Occupancy | `person` or `groups` | Occupancy detection |
| Energy / Power | `bolt` | Power / electricity |
| HVAC | `ac_unit` or `air` | Heating/cooling systems |
| Time / Clock | `schedule` | Temporal data |
| Network / Graph | `hub` | Connections / relationships |
| Settings / Configure | `settings` | Configuration |
| Create / Build | `edit` or `construction` | Creation phase |
| Operation | `trending_up` or `bar_chart` | Operational phase |
| Update / Refresh | `autorenew` or `sync` | Evolution / updates |
| Archive | `archive` or `inventory_2` | Retirement / storage |
| Alert | `warning` or `notification_important` | Warnings |
| Success | `check_circle` | Confirmation |
| Safety | `verified_user` | Safety / security |
| Savings | `savings` | Cost savings |
| Cloud | `cloud` | Cloud platform |
| Database | `database` or `storage` | Data storage |
| Extract | `download` | ETL extract |
| Transform | `transform` or `autorenew` | ETL transform |
| Load | `upload` | ETL load |
| Tree | `park` | Nature / context |
| Car / Vehicle | `directions_car` | Vehicle |
| Location | `location_on` or `gps_fixed` | GPS / positioning |

## Browse All Icons

Full icon reference: https://fonts.google.com/icons?selected=Material+Icons+Round
