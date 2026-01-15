# Videos Folder

This folder should contain the training video(s) for the course.

## Required Video

Add the following video to this folder:

| Filename | Description | Duration |
|----------|-------------|----------|
| `training_video.mp4` | Main course introduction/overview video | 5-15 minutes recommended |

## Video Requirements

### Format Specifications
- **Primary format:** MP4 (H.264 codec) - Best browser compatibility
- **Fallback formats:** WebM, OGG (optional, for older browsers)
- **Resolution:** 1080p (1920x1080) recommended, minimum 720p (1280x720)
- **Aspect ratio:** 16:9
- **Frame rate:** 30fps or 60fps
- **Audio:** AAC codec, stereo, 128-256 kbps

### File Size Guidelines
- Keep under 100MB for web delivery
- For longer videos, consider compression tools like HandBrake
- Target bitrate: 2-5 Mbps for 1080p

## Video Content Suggestions

The training video should cover:

1. **Welcome & Introduction** (1-2 min)
   - Course objectives
   - Why cybersecurity matters

2. **Core Concepts Overview** (2-3 min)
   - CIA Triad (Confidentiality, Integrity, Availability)
   - Defense in Depth

3. **Common Threats** (3-5 min)
   - Phishing demonstrations
   - Social engineering examples
   - Malware types

4. **Best Practices** (2-3 min)
   - Password security
   - Safe browsing habits
   - Reporting incidents

5. **Closing** (1 min)
   - Key takeaways
   - Next steps

## Video Player Features

The course includes these video features:

- **90% Completion Required:** Users must watch at least 90% of the video before proceeding
- **No Skip-Ahead:** Users cannot skip past their maximum watched position
- **Progress Saved:** Video progress is saved if the user leaves and returns
- **Fallback Upload:** If no video is present, users can upload their own

## Creating Training Videos

### Recording Tools
- **Screen recording:** OBS Studio (free), Camtasia, ScreenFlow
- **Presentation recording:** PowerPoint, Google Slides
- **Professional:** Adobe Premiere, DaVinci Resolve

### Tips for Effective Training Videos
1. **Keep it concise:** Aim for 5-15 minutes maximum
2. **Use visuals:** Show, don't just tell
3. **Clear audio:** Use a quality microphone
4. **Captions:** Add closed captions for accessibility
5. **Engaging pace:** Vary content to maintain attention

## Fallback Behavior

If `training_video.mp4` is not present or fails to load:
- The course displays an upload zone
- Users can drag-and-drop or browse for a video file
- Supported formats: MP4, WebM, OGG
- Uploaded videos work locally but don't persist across sessions

## Adding Multiple Videos

To add additional videos to other sections:

1. Add your video file to this folder (e.g., `phishing_demo.mp4`)
2. Update `index.html` with a new video element:
```html
<video id="additionalVideo" playsinline controls>
    <source src="videos/phishing_demo.mp4" type="video/mp4">
</video>
```
3. Add tracking in `course.js` if completion is required

## Compression Tips

Use HandBrake (free, cross-platform) with these settings:
- **Preset:** Fast 1080p30 or Very Fast 1080p30
- **Video Codec:** H.264 (x264)
- **Quality:** RF 20-23 (lower = better quality, larger file)
- **Audio:** AAC, Stereo, 160 kbps

Command line example with FFmpeg:
```bash
ffmpeg -i input.mp4 -c:v libx264 -crf 23 -preset fast -c:a aac -b:a 128k training_video.mp4
```
