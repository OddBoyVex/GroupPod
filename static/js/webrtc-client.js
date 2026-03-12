/**
 * WebRTC Client for Real-time Audio/Video
 */

class WebRTCClient {
    constructor() {
        this.localStream = null;
        this.peerConnections = {};
        this.recordedChunks = [];
        this.mediaRecorder = null;
    }

    async initializeLocalStream() {
        try {
            this.localStream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true
                },
                video: {
                    width: { ideal: 1280 },
                    height: { ideal: 720 }
                }
            });
            console.log("✅ Local stream initialized");
            return this.localStream;
        } catch (error) {
            console.error("❌ Failed to get media stream:", error);
            throw error;
        }
    }

    startRecording() {
        if (!this.localStream) return;

        const mediaRecorderOptions = {
            mimeType: 'video/webm;codecs=vp9,opus',
            videoBitsPerSecond: 2500000
        };

        try {
            this.mediaRecorder = new MediaRecorder(this.localStream, mediaRecorderOptions);
        } catch (error) {
            console.warn("VP9 not supported, trying VP8");
            const mediaRecorderOptions = {
                mimeType: 'video/webm;codecs=vp8,opus',
                videoBitsPerSecond: 2500000
            };
            this.mediaRecorder = new MediaRecorder(this.localStream, mediaRecorderOptions);
        }

        this.mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                this.recordedChunks.push(event.data);
            }
        };

        this.mediaRecorder.onstop = () => {
            const blob = new Blob(this.recordedChunks, { type: 'video/webm' });
            console.log("✅ Recording complete:", blob.size, "bytes");
        };

        this.mediaRecorder.start();
        console.log("✅ Recording started");
    }

    stopRecording() {
        if (this.mediaRecorder) {
            this.mediaRecorder.stop();
            console.log("✅ Recording stopped");
        }
    }

    closeAllConnections() {
        Object.values(this.peerConnections).forEach(pc => {
            pc.close();
        });
        this.peerConnections = {};
    }

    getConnectionStatus() {
        return this.peerConnections;
    }
}

// Create global instance
let webrtcClient;