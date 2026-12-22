export interface ToastItem {
    id: string;
    message: string;
    tone?: "neutral" | "positive" | "warning" | "danger" | "info";
    actionLabel?: string;
    onaction?: () => void;
    duration?: number;
    dismissible?: boolean;
    closing?: boolean;
}
export declare const toastConfig: {
    duration: number;
    max: number;
};
declare function dismiss(id: string): void;
declare function show(opts: string | Omit<ToastItem, "id"> & {
    id?: string;
}): string;
export declare const toast: {
    show: typeof show;
    dismiss: typeof dismiss;
    readonly list: ToastItem[];
    /** 마우스를 올리면 멈춤 */ pause(id: string): void;
    resume(t: ToastItem): void;
};
export {};
