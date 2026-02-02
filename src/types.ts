export type CardType =
    | 'Viettel'
    | 'Vinaphone'
    | 'Mobifone'
    | 'Zing'
    | 'Vietnamobile'
    | 'Vcoin'
    | 'Gate'
    | 'Garena';

export interface CardSubmissionRequest {
    type: CardType;
    mathe: string;
    seri: string;
    menhgia: number;
    content: string;
}

export interface CardSubmissionResponse {
    status: string;
    transaction_id?: string;
    amount?: number;
    title?: string;
    msg: string;
}

export type CallbackStatus = 'thanhcong' | 'thatbai' | 'saimenhgia';

export interface CardCallbackData {
    status: CallbackStatus;
    serial: string;
    pin: string;
    card_type: CardType;
    amount: string;
    receive_amount: string;
    real_amount: string;
    noidung: string;
    content: string;
}

export interface CheckStatusResponse {
    status: string;
    amount: string;
    msg: string;
}

export interface DiscountItem {
    card_type: CardType;
    discount: {
        [denomination: string]: string;
    };
}

export type DiscountInfo = DiscountItem[];
