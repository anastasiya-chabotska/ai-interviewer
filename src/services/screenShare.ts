/**
 * Screen Sharing & Canvas Snapshot Service
 */

export class ScreenShareController {
  private mediaStream: MediaStream | null = null;
  private videoElement: HTMLVideoElement | null = null;
  private canvasElement: HTMLCanvasElement | null = null;
  private captureIntervalId: number | null = null;

  public async startScreenShare(onFrameCaptured: (jpegBase64: string) => void, intervalMs = 2000): Promise<boolean> {
    try {
      this.mediaStream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          displaySurface: 'browser' as any,
          width: { max: 1280 },
          height: { max: 720 },
          frameRate: { max: 5 }
        },
        audio: false
      });

      this.videoElement = document.createElement('video');
      this.videoElement.srcObject = this.mediaStream;
      this.videoElement.play();

      this.canvasElement = document.createElement('canvas');
      const ctx = this.canvasElement.getContext('2d');

      // Listen for when user stops screen share from browser native UI
      this.mediaStream.getVideoTracks()[0].onended = () => {
        this.stopScreenShare();
      };

      // Periodic frame snapshot
      this.captureIntervalId = window.setInterval(() => {
        if (!this.videoElement || !this.canvasElement || !ctx) return;
        if (this.videoElement.videoWidth === 0 || this.videoElement.videoHeight === 0) return;

        this.canvasElement.width = 1280;
        this.canvasElement.height = 720;

        ctx.drawImage(this.videoElement, 0, 0, 1280, 720);
        const dataUrl = this.canvasElement.toDataURL('image/jpeg', 0.6);
        const base64 = dataUrl.replace(/^data:image\/jpeg;base64,/, '');

        onFrameCaptured(base64);
      }, intervalMs);

      return true;
    } catch (err) {
      console.warn('Screen share cancelled or not granted:', err);
      return false;
    }
  }

  public stopScreenShare() {
    if (this.captureIntervalId) {
      clearInterval(this.captureIntervalId);
      this.captureIntervalId = null;
    }

    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((track) => track.stop());
      this.mediaStream = null;
    }

    if (this.videoElement) {
      this.videoElement.srcObject = null;
      this.videoElement = null;
    }
  }

  public captureCanvasElement(canvas: HTMLCanvasElement): string {
    const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
    return dataUrl.replace(/^data:image\/jpeg;base64,/, '');
  }
}
