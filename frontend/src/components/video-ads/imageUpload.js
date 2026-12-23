export const readImageFile = (file, maxSize = 900) =>
    new Promise((resolve, reject) => {
        if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
            reject(new Error("Use a JPG, PNG or WebP photo."));
            return;
        }
        if (file.size > 10 * 1024 * 1024) {
            reject(new Error("That photo is larger than 10 MB."));
            return;
        }
        const reader = new FileReader();
        reader.onerror = () => reject(new Error("Could not read that photo."));
        reader.onload = () => {
            const image = new Image();
            image.onload = () => {
                const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
                const canvas = document.createElement("canvas");
                canvas.width = Math.round(image.width * scale);
                canvas.height = Math.round(image.height * scale);
                canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
                resolve(canvas.toDataURL("image/jpeg", 0.82));
            };
            image.onerror = () => reject(new Error("Could not read that photo."));
            image.src = reader.result;
        };
        reader.readAsDataURL(file);
    });
