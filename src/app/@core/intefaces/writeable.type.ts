export type RemoveReadonly<T> = {
    [key in keyof T]: T[key] extends any[] ? RemoveReadonly<T[key]> : T[key];
  };

  type MyEqual<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false

export type MutableKeys<T> = keyof {
  [Key in keyof T as MyEqual<Pick<T, Key>, Readonly<Pick<T, Key>>> extends true ? never : Key ]: any
}