import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';

/**
 * Post-processing stack shared by the scenes. Bloom is what turns the emissive
 * cyan/gold geometry into the neon "hologram" glow. `mipmapBlur` keeps it cheap.
 * Kept intentionally restrained so text/edges stay legible.
 */
export default function Effects({ intensity = 0.9, vignette = true }) {
  return (
    <EffectComposer disableNormalPass multisampling={0}>
      <Bloom
        intensity={intensity}
        luminanceThreshold={0.18}
        luminanceSmoothing={0.5}
        mipmapBlur
        radius={0.75}
      />
      {vignette ? <Vignette eskil={false} offset={0.25} darkness={0.85} /> : <></>}
    </EffectComposer>
  );
}
