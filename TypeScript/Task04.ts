// Написать свою реализацию Partial

type MyPartial<T> = {
    [Key in keyof T]?: T[Key];
};
