import * as THREE from "three";

export class GameScene {
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly renderer: THREE.WebGLRenderer;

  private readonly desiredCamPos = new THREE.Vector3();
  private readonly targetLookAt = new THREE.Vector3();
  private slowFrameCount = 0;
  private downscaledPixelRatio = false;

  constructor(container: HTMLElement) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x7ec8ff);
    this.scene.fog = new THREE.FogExp2(0x9ad5ff, 0.012);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 180);
    this.camera.position.set(0, 6.5, 13);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(this.renderer.domElement);

    const hemiLight = new THREE.HemisphereLight(0xeef8ff, 0x6999b8, 0.9);
    this.scene.add(hemiLight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    this.scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xfff6dc, 1.25);
    dirLight.position.set(10, 18, 12);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.set(2048, 2048);
    dirLight.shadow.camera.near = 1;
    dirLight.shadow.camera.far = 75;
    const d = 32;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    dirLight.shadow.bias = -0.0005;
    this.scene.add(dirLight);

    window.addEventListener("resize", this.handleResize);
  }

  private handleResize = (): void => {
    const parent = this.renderer.domElement.parentElement;
    const width = parent?.clientWidth || window.innerWidth;
    const height = parent?.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    const maxRatio = this.downscaledPixelRatio ? 1.25 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxRatio));
    this.renderer.setSize(width, height);
  };

  public monitorFrameBudget(rawDtSec: number): void {
    if (this.downscaledPixelRatio) return;
    if (rawDtSec > 0.028) {
      this.slowFrameCount += 1;
      if (this.slowFrameCount >= 18) {
        this.downscaledPixelRatio = true;
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      }
    } else {
      this.slowFrameCount = Math.max(0, this.slowFrameCount - 1);
    }
  }

  public updateCamera(playerPos: THREE.Vector3, dt: number): void {
    this.desiredCamPos.set(
      playerPos.x + 1.4,
      Math.max(-2.0, playerPos.y + 4.0),
      playerPos.z + 10.2
    );
    const lerpFactor = 1 - Math.exp(-6.5 * dt);
    this.camera.position.lerp(this.desiredCamPos, lerpFactor);

    this.targetLookAt.set(playerPos.x + 1.4, playerPos.y + 1.1, playerPos.z);
    this.camera.lookAt(this.targetLookAt);
  }

  public setSkyTheme(skyHex: number): void {
    (this.scene.background as THREE.Color).setHex(skyHex);
    if (this.scene.fog) {
      this.scene.fog.color.setHex(skyHex);
    }
  }

  public render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  public dispose(): void {
    window.removeEventListener("resize", this.handleResize);
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
    }
  }
}
