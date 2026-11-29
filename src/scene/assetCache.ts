import * as THREE from 'three';
import { resolveAssetUrl } from '../utils/assetUrl';

interface CachedTextureEntry {
  texture: THREE.Texture;
  refs: number;
}

const textureCache = new Map<string, CachedTextureEntry>();
const sharedTextureLoader = new THREE.TextureLoader();

/**
 * Loads and caches a Three.js texture by normalized URL so identical sky/effect
 * textures are never downloaded or uploaded to GPU memory more than once.
 */
export function acquireSharedTexture(
  path: string,
  options?: {
    colorSpace?: THREE.ColorSpace;
    anisotropy?: number;
    flipY?: boolean;
  },
): THREE.Texture {
  const resolved = resolveAssetUrl(path);
  const existing = textureCache.get(resolved);
  if (existing) {
    existing.refs += 1;
    if (options?.anisotropy && existing.texture.anisotropy < options.anisotropy) {
      existing.texture.anisotropy = options.anisotropy;
    }
    return existing.texture;
  }

  const texture = sharedTextureLoader.load(resolved);
  if (options?.colorSpace) {
    texture.colorSpace = options.colorSpace;
  }
  if (options?.anisotropy !== undefined) {
    texture.anisotropy = options.anisotropy;
  }
  if (options?.flipY !== undefined) {
    texture.flipY = options.flipY;
  }

  textureCache.set(resolved, { texture, refs: 1 });
  return texture;
}

/**
 * Decrements the reference count for a shared texture and disposes it when unused.
 */
export function releaseSharedTexture(path: string): void {
  const resolved = resolveAssetUrl(path);
  const existing = textureCache.get(resolved);
  if (!existing) return;
  existing.refs -= 1;
  if (existing.refs <= 0) {
    existing.texture.dispose();
    textureCache.delete(resolved);
  }
}
