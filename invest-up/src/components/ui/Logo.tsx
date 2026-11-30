import { Image } from 'react-native';

/** Ícone do app (o mesmo do APK), com cantos arredondados proporcionais ao tamanho. */
export function Logo({ tamanho = 32 }: { tamanho?: number }) {
  return (
    <Image
      source={require('../../../assets/icon.png')}
      style={{ width: tamanho, height: tamanho, borderRadius: tamanho * 0.25 }}
      accessibilityLabel="Invest Up"
    />
  );
}
