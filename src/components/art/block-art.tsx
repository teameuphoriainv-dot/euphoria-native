/**
 * The two picture sets the whole app draws from, both made for the website first so the two
 * products look like one:
 *
 *   BlockArt  big objects built from small blocks (assets/blocks, 512px). One per course, plus the
 *             trophy, coin, gift and so on. For 40pt and up: this is the art of a screen.
 *   CleanIcon flat three-tone icons (assets/icons, 144px). For 40pt and down: tab bar, rows, chips.
 *
 * Block art is unreadable small and an icon looks empty large, so each has its own size range.
 * Sources: Euphoria/voxel-icons (models.py, models_app.py to models_app5.py, render_app.py) and voxel-icons/site.
 *
 * Every picture is decoration: the words beside it carry the meaning, so both are hidden from
 * VoiceOver.
 */
import { Image, type ImageSourcePropType, type ImageStyle, type StyleProp } from 'react-native';

const BLOCKS = {
  bolt: require('../../../assets/blocks/bolt.webp'),
  brain: require('../../../assets/blocks/brain.webp'),
  clock: require('../../../assets/blocks/clock.webp'),
  compass: require('../../../assets/blocks/compass.webp'),
  drop: require('../../../assets/blocks/drop.webp'),
  hourglass: require('../../../assets/blocks/hourglass.webp'),
  question: require('../../../assets/blocks/question.webp'),
  tag: require('../../../assets/blocks/tag.webp'),
  friends: require('../../../assets/blocks/friends.webp'),
  heart: require('../../../assets/blocks/heart.webp'),
  news: require('../../../assets/blocks/news.webp'),
  snow: require('../../../assets/blocks/snow.webp'),
  book: require('../../../assets/blocks/book.webp'),
  chart: require('../../../assets/blocks/chart.webp'),
  coin: require('../../../assets/blocks/coin.webp'),
  crown: require('../../../assets/blocks/crown.webp'),
  dice: require('../../../assets/blocks/dice.webp'),
  flame: require('../../../assets/blocks/flame.webp'),
  gem: require('../../../assets/blocks/gem.webp'),
  gift: require('../../../assets/blocks/gift.webp'),
  globe: require('../../../assets/blocks/globe.webp'),
  cap: require('../../../assets/blocks/cap.webp'),
  bulb: require('../../../assets/blocks/bulb.webp'),
  lock: require('../../../assets/blocks/lock.webp'),
  piggy: require('../../../assets/blocks/piggy.webp'),
  rocket: require('../../../assets/blocks/rocket.webp'),
  seedling: require('../../../assets/blocks/seedling.webp'),
  shield: require('../../../assets/blocks/shield.webp'),
  star: require('../../../assets/blocks/star.webp'),
  tower: require('../../../assets/blocks/tower.webp'),
  trophy: require('../../../assets/blocks/trophy.webp'),
  vault: require('../../../assets/blocks/vault.webp'),
  car: require('../../../assets/blocks/car.webp'),
  card: require('../../../assets/blocks/card.webp'),
  coins: require('../../../assets/blocks/coins.webp'),
  house: require('../../../assets/blocks/house.webp'),
  ladder: require('../../../assets/blocks/ladder.webp'),
  magnifier: require('../../../assets/blocks/magnifier.webp'),
  phone: require('../../../assets/blocks/phone.webp'),
  scales: require('../../../assets/blocks/scales.webp'),
  umbrella: require('../../../assets/blocks/umbrella.webp'),
} satisfies Record<string, ImageSourcePropType>;

const ICONS = {
  backpack: require('../../../assets/icons/backpack.webp'),
  bell: require('../../../assets/icons/bell.webp'),
  bolt: require('../../../assets/icons/bolt.webp'),
  book: require('../../../assets/icons/book.webp'),
  bull: require('../../../assets/icons/bull.webp'),
  certificate: require('../../../assets/icons/certificate.webp'),
  chartDown: require('../../../assets/icons/chart-down.webp'),
  chartUp: require('../../../assets/icons/chart-up.webp'),
  chat: require('../../../assets/icons/chat.webp'),
  coin: require('../../../assets/icons/coin.webp'),
  controller: require('../../../assets/icons/controller.webp'),
  crown: require('../../../assets/icons/crown.webp'),
  flame: require('../../../assets/icons/flame.webp'),
  gear: require('../../../assets/icons/gear.webp'),
  gem: require('../../../assets/icons/gem.webp'),
  gift: require('../../../assets/icons/gift.webp'),
  globe: require('../../../assets/icons/globe.webp'),
  house: require('../../../assets/icons/house.webp'),
  lightbulb: require('../../../assets/icons/lightbulb.webp'),
  lock: require('../../../assets/icons/lock.webp'),
  medal: require('../../../assets/icons/medal.webp'),
  newspaper: require('../../../assets/icons/newspaper.webp'),
  person: require('../../../assets/icons/person.webp'),
  piggyBank: require('../../../assets/icons/piggy-bank.webp'),
  rocket: require('../../../assets/icons/rocket.webp'),
  seedling: require('../../../assets/icons/seedling.webp'),
  shield: require('../../../assets/icons/shield.webp'),
  snowflake: require('../../../assets/icons/snowflake.webp'),
  star: require('../../../assets/icons/star.webp'),
  target: require('../../../assets/icons/target.webp'),
  trophy: require('../../../assets/icons/trophy.webp'),
} satisfies Record<string, ImageSourcePropType>;

export type BlockName = keyof typeof BLOCKS;
export type CleanIconName = keyof typeof ICONS;

type PictureProps = { size: number; style?: StyleProp<ImageStyle> };

function Picture({ source, size, style }: PictureProps & { source: ImageSourcePropType }) {
  return (
    <Image
      source={source}
      style={[{ width: size, height: size }, style]}
      resizeMode="contain"
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    />
  );
}

export function BlockArt({ name, ...rest }: PictureProps & { name: BlockName }) {
  return <Picture source={BLOCKS[name]} {...rest} />;
}

export function CleanIcon({ name, ...rest }: PictureProps & { name: CleanIconName }) {
  return <Picture source={ICONS[name]} {...rest} />;
}
