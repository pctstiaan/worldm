// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight, SymbolViewProps } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

type IconMapping = Record<SymbolViewProps["name"], ComponentProps<typeof MaterialIcons>["name"]>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * SF Symbols to Material Icons mappings.
 */
const MAPPING = {
  // Tab bar icons
  "house.fill": "home",
  "map.fill": "map",
  "newspaper.fill": "article",
  "brain.head.profile": "psychology",
  "chart.line.uptrend.xyaxis": "show-chart",
  "gearshape.fill": "settings",
  // Common UI icons
  "paperplane.fill": "send",
  "chevron.left.forwardslash.chevron.right": "code",
  "chevron.right": "chevron-right",
  "chevron.down": "expand-more",
  "chevron.up": "expand-less",
  "xmark": "close",
  "xmark.circle.fill": "cancel",
  "checkmark.circle.fill": "check-circle",
  "exclamationmark.triangle.fill": "warning",
  "info.circle.fill": "info",
  "bell.fill": "notifications",
  "bell.badge.fill": "notifications-active",
  "magnifyingglass": "search",
  "arrow.clockwise": "refresh",
  "arrow.up.right.square": "open-in-new",
  "globe": "public",
  "location.fill": "location-on",
  "clock.fill": "schedule",
  "star.fill": "star",
  "bookmark.fill": "bookmark",
  "square.and.arrow.up": "share",
  "shield.fill": "security",
  "antenna.radiowaves.left.and.right": "wifi-tethering",
  "waveform": "graphic-eq",
  "bolt.fill": "bolt",
  "flame.fill": "local-fire-department",
  "drop.fill": "water-drop",
  "tornado": "cyclone",
  "airplane": "flight",
  "ferry": "directions-boat",
  "building.2.fill": "business",
  "person.fill": "person",
  "person.2.fill": "group",
  "eye.fill": "visibility",
  "eye.slash.fill": "visibility-off",
  "slider.horizontal.3": "tune",
  "line.3.horizontal.decrease.circle": "filter-list",
  "circle.fill": "circle",
  "square.fill": "square",
  "triangle.fill": "change-history",
  "minus.circle.fill": "remove-circle",
  "plus.circle.fill": "add-circle",
  "arrow.left": "arrow-back",
  "arrow.right": "arrow-forward",
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}
