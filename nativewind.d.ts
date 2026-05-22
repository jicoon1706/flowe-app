import 'nativewind';
declare module 'nativewind' {
  export function styled<P>(component: React.ComponentType<P>): React.ComponentType<P>;
}
declare module '*.css' {
  const content: string;
  export default content;
}
