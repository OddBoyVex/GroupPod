/**
 * Scene Editor for Podcast Studio
 */

class SceneEditor {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.scenes = [];
        this.currentScene = null;
        this.selectedOverlay = null;
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        const addSceneBtn = document.getElementById("add-scene-btn");
        if (addSceneBtn) {
            addSceneBtn.addEventListener("click", () => this.addScene());
        }

        const addTextBtn = document.getElementById("add-overlay-text-btn");
        if (addTextBtn) {
            addTextBtn.addEventListener("click", () => this.addTextOverlay());
        }

        const addImageBtn = document.getElementById("add-overlay-image-btn");
        if (addImageBtn) {
            addImageBtn.addEventListener("click", () => this.addImageOverlay());
        }

        const deleteBtn = document.getElementById("delete-overlay-btn");
        if (deleteBtn) {
            deleteBtn.addEventListener("click", () => this.deleteOverlay());
        }
    }

    addScene() {
        const sceneId = `scene-${Date.now()}`;
        const scene = {
            id: sceneId,
            name: `Scene ${this.scenes.length + 1}`,
            overlays: [],
            duration: 10
        };
        this.scenes.push(scene);
        this.currentScene = scene;
        this.renderSceneList();
        console.log("✅ Scene added:", scene.name);
    }

    addTextOverlay() {
        if (!this.currentScene) {
            alert("Please create a scene first");
            return;
        }

        const text = prompt("Enter text:");
        if (!text) return;

        const overlay = {
            id: `text-${Date.now()}`,
            type: 'text',
            content: text,
            x: 50,
            y: 50,
            fontSize: 24,
            color: '#00FF00'
        };

        this.currentScene.overlays.push(overlay);
        this.renderCanvas();
        console.log("✅ Text overlay added");
    }

    addImageOverlay() {
        if (!this.currentScene) {
            alert("Please create a scene first");
            return;
        }

        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                const overlay = {
                    id: `image-${Date.now()}`,
                    type: 'image',
                    src: event.target.result,
                    x: 50,
                    y: 50,
                    width: 200,
                    height: 200
                };

                this.currentScene.overlays.push(overlay);
                this.renderCanvas();
                console.log("✅ Image overlay added");
            };
            reader.readAsDataURL(file);
        };
        input.click();
    }

    deleteOverlay() {
        if (!this.selectedOverlay) {
            alert("Please select an overlay to delete");
            return;
        }

        this.currentScene.overlays = this.currentScene.overlays.filter(
            o => o.id !== this.selectedOverlay.id
        );
        this.selectedOverlay = null;
        this.renderCanvas();
        console.log("✅ Overlay deleted");
    }

    renderSceneList() {
        const sceneList = document.getElementById("scene-list");
        if (!sceneList) return;

        sceneList.innerHTML = '';
        this.scenes.forEach(scene => {
            const li = document.createElement('li');
            li.textContent = scene.name;
            li.className = this.currentScene?.id === scene.id ? 'active' : '';
            li.onclick = () => {
                this.currentScene = scene;
                this.renderSceneList();
                this.renderCanvas();
            };
            sceneList.appendChild(li);
        });
    }

    renderCanvas() {
        const canvas = document.getElementById("scene-canvas");
        if (!canvas || !this.currentScene) return;

        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw overlays
        this.currentScene.overlays.forEach(overlay => {
            if (overlay.type === 'text') {
                ctx.fillStyle = overlay.color || '#00FF00';
                ctx.font = `${overlay.fontSize}px Arial`;
                ctx.fillText(overlay.content, overlay.x, overlay.y);
            }
        });

        // Draw grid for reference
        ctx.strokeStyle = '#333333';
        for (let i = 0; i < canvas.width; i += 100) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, canvas.height);
            ctx.stroke();
        }
        for (let i = 0; i < canvas.height; i += 100) {
            ctx.beginPath();
            ctx.moveTo(0, i);
            ctx.lineTo(canvas.width, i);
            ctx.stroke();
        }
    }
}

// Initialize scene editor when page loads
document.addEventListener("DOMContentLoaded", () => {
    const editor = new SceneEditor("scene-editor-section");
    window.sceneEditor = editor;
});