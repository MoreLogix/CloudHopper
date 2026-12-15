import * as THREE from "three";

export class GameScene {
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly renderer: THREE.WebGLRenderer;

  private readonly desiredCamPos = new THREE.Vector3();
  private readonly targetLookAt = new THREE.Vector3();
  private slowFrameCount = 0;
  private downscaledPixelRatio = false;

  private readonly skyCanvas: HTMLCanvasElement;
  private readonly skyTexture: THREE.CanvasTexture;
  private readonly skyTopColor = new THREE.Color(0x4ea8de);
  private readonly skyBottomColor = new THREE.Color(0xcaf0f8);
  private readonly skyHorizonColor = new THREE.Color(0xfff9ec);

  private readonly sunGroup = new THREE.Group();
  private readonly sunGeo: THREE.SphereGeometry;
  private readonly sunMat: THREE.MeshBasicMaterial;
  private readonly haloGeo: THREE.SphereGeometry;
  private readonly haloMat: THREE.MeshBasicMaterial;

  private readonly starGeo: THREE.BufferGeometry;
  private readonly starMat: THREE.PointsMaterial;
  private readonly starPoints: THREE.Points;

  constructor(container: HTMLElement) {
    this.scene = new THREE.Scene();

    this.skyCanvas = document.createElement("canvas");
    this.skyCanvas.width = 4;
    this.skyCanvas.height = 512;
    this.skyTexture = new THREE.CanvasTexture(this.skyCanvas);
    this.skyTexture.colorSpace = THREE.SRGBColorSpace;
    this.paintSkyGradient(0x4ea8de, 0xcaf0f8, false);
    this.scene.background = this.skyTexture;
    this.scene.fog = new THREE.FogExp2(0xbde4ff, 0.008);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 220);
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

    const hemiLight = new THREE.HemisphereLight(0xeef8ff, 0x6999b8, 0.95);
    this.scene.add(hemiLight);

    const ambient = new THREE.AmbientLight(0xffffff, 0.48);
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

    // Glowing Sun / Moon + soft halo in distant sky
    this.sunGeo = new THREE.SphereGeometry(3.4, 24, 20);
    this.sunMat = new THREE.MeshBasicMaterial({ color: 0xfff3b0, fog: false });
    this.haloGeo = new THREE.SphereGeometry(5.6, 24, 20);
    this.haloMat = new THREE.MeshBasicMaterial({
      color: 0xffe66d,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      fog: false,
    });
    const sunMesh = new THREE.Mesh(this.sunGeo, this.sunMat);
    const haloMesh = new THREE.Mesh(this.haloGeo, this.haloMat);
    this.sunGroup.add(sunMesh, haloMesh);
    this.sunGroup.position.set(16, 22, -48);
    this.scene.add(this.sunGroup);

    // 320 Twinkling Stars for night/space/sunset stages
    const starCount = 320;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = -40 + Math.random() * 180;
      positions[i * 3 + 1] = -8 + Math.random() * 52;
      positions[i * 3 + 2] = -32 - Math.random() * 32;
    }
    this.starGeo = new THREE.BufferGeometry();
    this.starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    this.starMat = new THREE.PointsMaterial({
      color: 0xfff8d6,
      size: 0.55,
      transparent: true,
      opacity: 0.95,
      fog: false,
    });
    this.starPoints = new THREE.Points(this.starGeo, this.starMat);
    this.starPoints.visible = false;
    this.scene.add(this.starPoints);

    window.addEventListener("resize", this.handleResize);
  }

  private paintSkyGradient(topHex: number, bottomHex: number, isDark: boolean): void {
    this.skyTopColor.setHex(topHex);
    this.skyBottomColor.setHex(bottomHex);
    this.skyHorizonColor.copy(this.skyBottomColor).lerp(new THREE.Color(isDark ? 0x1e2952 : 0xffffff), isDark ? 0.2 : 0.45);
    const ctx = this.skyCanvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, this.skyCanvas.height);
      grad.addColorStop(0, `#${this.skyTopColor.getHexString()}`);
      grad.addColorStop(0.62, `#${this.skyBottomColor.getHexString()}`);
      grad.addColorStop(1, `#${this.skyHorizonColor.getHexString()}`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.skyCanvas.width, this.skyCanvas.height);
    }
    this.skyTexture.needsUpdate = true;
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

    // Gentle parallax for distant sun/moon & stars
    this.sunGroup.position.x = this.camera.position.x * 0.88 + 14;
    this.sunGroup.position.y = this.camera.position.y * 0.55 + 16;
    this.starPoints.position.x = this.camera.position.x * 0.35;
  }

  public setSkyTheme(topHex: number, bottomHex = 0xcaf0f8, isDark = false): void {
    this.paintSkyGradient(topHex, bottomHex, isDark);
    if (this.scene.fog) {
      this.scene.fog.color.copy(this.skyBottomColor);
    }
    this.starPoints.visible = isDark || topHex === 0x5a189a;
    if (isDark) {
      // Glowing Moon
      this.sunMat.color.setHex(0xf8f9fa);
      this.haloMat.color.setHex(0xa8dadc);
      this.haloMat.opacity = 0.24;
    } else {
      // Glowing Sun
      this.sunMat.color.setHex(0xfff3b0);
      this.haloMat.color.setHex(0xffe66d);
      this.haloMat.opacity = 0.28;
    }
  }

  public render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  public dispose(): void {
    window.removeEventListener("resize", this.handleResize);
    this.skyTexture.dispose();
    this.sunGeo.dispose();
    this.sunMat.dispose();
    this.haloGeo.dispose();
    this.haloMat.dispose();
    this.starGeo.dispose();
    this.starMat.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
    }
  }
}
