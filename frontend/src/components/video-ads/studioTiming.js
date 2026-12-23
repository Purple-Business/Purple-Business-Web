export const sceneTimes = (duration) => {
    if (duration === "60s") return ["0:00", "0:06", "0:20", "0:38", "0:52"];
    if (duration === "30s") return ["0:00", "0:04", "0:12", "0:22", "0:27"];
    return ["0:00", "0:03", "0:08", "0:12", "0:14"];
};

export const durationSeconds = (duration) => (duration === "60s" ? 60 : duration === "30s" ? 30 : 15);

export const timeToSeconds = (label) => {
    const [minutes, seconds] = String(label).split(":").map(Number);
    return (minutes || 0) * 60 + (seconds || 0);
};

export const formatSeconds = (total) => {
    const safe = Math.max(0, Math.round(total));
    return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
};
