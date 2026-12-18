# ReadingFilterYT

A Chrome extension (Manifest V3) for YouTube that combines a customizable warm reading light filter with a Material 3 (M3) timestamped study notes sidebar.

---

## Demo

### 1. Warm Reading Light Filter

Demonstration of the customizable warm reading light
filter, including its adjustable warmth and opacity controls.

![yellowFilter](https://github.com/user-attachments/assets/99862cfd-1109-4281-aba9-fe92f06e3624)


### 2. Timestamped Notes Panel

Demonstration of the timestamped study notes sidebar
and its editing functionality.

![notesPanel](https://github.com/user-attachments/assets/2a226edc-040f-4a8c-b249-c4b1a3b6827d)


---

## Features

### Warm Reading Light Filter
- **Customizable Filter Controls:** Adjust **Yellow Warmth** (`10%–100%`, default `40%`) and **Brightness** (`30%–100%`, default `90%`) directly on YouTube `<video>` elements via CSS filters (`sepia`, `hue-rotate(-15deg)`, `contrast(0.95)`, and `brightness`).
- **Real-Time Storage Sync:** Settings are persisted and synced across Chrome sessions using `chrome.storage.sync`, updating active video tabs immediately when sliders or the toggle change.
- **Smart Video Detection:** The filter hotkey and toast notification only trigger on `/watch` and `/shorts` pages when a `<video>` element is active, keeping the homepage and search feed quiet.
- **M3 Snackbar Toast:** Displays a pill-shaped (`28px` border radius) toast notification at the top of the screen with Material 3 slide-in/slide-out animations when toggling the filter.

### Material 3 Notes Sidebar
- **Time-of-Day Dynamic Header:** Updates automatically based on local time (`Morning Scribbles`, `Midday Brain Dump`, `Evening Checkpoints`, or `Midnight Quest Log`).
- **Focused Study Editor:** Keeps a bold, larger Title input above an expanded Details `<textarea>` with a fixed layout so adding more notes never shrinks your writing space.
- **Automatic Timestamp Linking:** Captures the current playback position (`MM:SS`) and generates direct `&t=Xs` jump links for each saved note.
- **Particle Scatter Feedback:** Triggers a 20-particle burst animation from the **Add Note** button when saving a note.

### Saved Notes Bottom Sheet & Edit Modal
- **Slide-Up Shutter Sheet:** Saved notes stay tucked behind an **All Notes (X)** bottom trigger button and glide up over the editor with a grab-handle bar and dismiss button (`▼`).
- **Accordion Note Cards:** Each saved card displays the Title, Timestamp badge, **Edit** button, and circular soft-red **Delete** button (`✕`). Clicking a note title smoothly expands or collapses the body using CSS Grid transitions (`grid-template-rows`).
- **M3 Square Edit Modal:** Clicking **Edit** opens a centered `320px × 320px` modal (`border-radius: 28px`) over a blurred scrim backdrop with pre-filled borderless inputs, emphasized scale/fade motion (`400ms` enter / `200ms` exit), and a bottom-right **Save** button. Dismisses on **Save**, backdrop click, or `Escape`.

### Extension Popup Menu
- **Material 3 Dark Theme:** Styled with dark tonal surface tokens (`#141318`, `#201f25`, `#2b2930`), warm amber accents (`#f8bd67`), and `Plus Jakarta Sans` typography.
- **Inline Shortcut Reference:** Displays both global hotkeys clearly in single-line badges at the top of the popup.
- **Expressive Thick Sliders:** Uses thick-track pill sliders and a pill-shaped `Filter: ON/OFF` toggle button.

### Export Options
- **Markdown (`.md`):** Exports all saved notes for the current video with formatted headings, clickable timestamp links, and note bodies.
- **Anki (`.txt`):** Exports notes as tab-separated values (`#separator:tab`, `#html:false`) ready for Anki flashcard imports.

---

## Keyboard Shortcuts

| Action | Shortcut | Notes |
| :--- | :--- | :--- |
| Toggle Reading Filter | `Alt + Shift + Y` | Works on `/watch` and `/shorts` pages only |
| Open / Close Notes Panel | `Alt + N` | Toggles the floating sidebar on YouTube |
| Close Edit Modal | `Escape` | Also closes when clicking outside the modal |

---

## Project Structure

```text
READINGFILTERYT/
├── manifest.json     # Extension config (Manifest V3), permissions, content script rules
├── popup.html        # M3 toolbar popup UI and styling
├── popup.js          # Popup state logic and chrome.storage.sync handlers
├── content.js        # Video filter engine, smart page check, and M3 snackbar toast
├── notes.js          # Notes sidebar, bottom sheet, accordion cards, edit modal, exporters
├── icon16.png        # 16×16 extension icon
├── icon48.png        # 48×48 extension icon
├── icon128.png       # 128×128 extension icon
├── .gitignore        # Ignored local/OS files
└── README.md         # Project documentation
```

---

## Tech Stack

- **Chrome Extensions Manifest V3**
- **Vanilla JavaScript (ES6+)**
- **HTML5 & CSS3** (Custom properties, CSS Grid accordion transitions, Keyframe animations)
- **Chrome Storage Sync API** (`chrome.storage.sync`)
- **Typography:** Plus Jakarta Sans (Google Fonts)

---

## Installation (Local / Unpacked)

1. Clone this repository (or download and extract the ZIP):
   ```bash
   git clone [https://github.com/Swas-esc/ReadingFilterYT.git](https://github.com/Swas-esc/ReadingFilterYT.git)
   ```
2. Open Google Chrome and navigate to:
   ```text
   chrome://extensions/
   ```
3. Enable **Developer mode** using the toggle in the top-right corner.
4. Click **Load unpacked** and select the `ReadingFilterYT` folder.
5. Open any YouTube video (`https://www.youtube.com/watch?...`) and click the **ReadingFilterYT** toolbar icon or use the keyboard shortcuts above.

---


## Known Limitations & Roadmap

- **Note Persistence:** Saved notes (`videoNotes`) are currently stored in memory only, so refreshing or closing the YouTube tab clears them. Planned improvement: persist notes per video ID using `chrome.storage.local`.
- **Visual Previews:** Add UI screenshots or a short demo GIF under an `assets/` folder.

---

## License

This project is licensed under the **MIT License**.
