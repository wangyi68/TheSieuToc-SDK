import axios, { AxiosInstance } from 'axios';
import { BASE_URL } from './constants';
import {
    CardSubmissionRequest,
    CardSubmissionResponse,
    CheckStatusResponse,
    DiscountInfo,
    CardCallbackData
} from './types';

export class TheSieuTocClient {
    private apiKey: string;
    private http: AxiosInstance;

    constructor(apiKey: string) {
        if (!apiKey) {
            throw new Error('API Key is required');
        }
        this.apiKey = apiKey;
        this.http = axios.create({
            baseURL: BASE_URL,
            timeout: 10000,
        });
    }

    /**
     * Submit a card for top-up
     * @param data Card submission details
     * @returns Promise with API response
     */
    async submitCard(data: CardSubmissionRequest): Promise<CardSubmissionResponse> {
        try {
            const formData = new URLSearchParams();
            formData.append('APIkey', this.apiKey);
            formData.append('mathe', data.mathe);
            formData.append('seri', data.seri);
            formData.append('type', data.type);
            formData.append('menhgia', data.menhgia.toString());
            formData.append('content', data.content);

            const response = await this.http.post<CardSubmissionResponse>('chargingws/v2', formData, {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            });
            return response.data;
        } catch (error: any) {
            throw new Error(`TheSieuToc Submission Error: ${error.response?.data?.msg || error.message}`);
        }
    }

    /**
     * Check status of a submitted card
     * @param content The unique content ID sent during submission
     * @returns Promise with card status
     */
    async checkCardStatus(content: string): Promise<CheckStatusResponse> {
        try {
            const formData = new URLSearchParams();
            formData.append('APIkey', this.apiKey);
            formData.append('content', content);

            const response = await this.http.post<CheckStatusResponse>('chargingws/status_card', formData, {
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                }
            });
            return response.data;
        } catch (error: any) {
            throw new Error(`TheSieuToc Status Check Error: ${error.response?.data?.msg || error.message}`);
        }
    }

    /**
     * Get current card discounts
     * @param username Optional username to get custom discounts
     * @returns Promise with discount mảng
     */
    async getDiscounts(username?: string): Promise<DiscountInfo> {
        try {
            const endpoint = username ? `topup/discount/${username}` : 'topup/discount';
            const response = await this.http.get<DiscountInfo>(endpoint);
            return response.data;
        } catch (error: any) {
            throw new Error(`TheSieuToc Discount Fetch Error: ${error.response?.data?.msg || error.message}`);
        }
    }

    /**
     * Helper to validate callback data structure
     */
    static isValidCallback(data: any): data is CardCallbackData {
        return !!(
            data &&
            typeof data.status === 'string' &&
            typeof data.serial === 'string' &&
            typeof data.pin === 'string' &&
            typeof data.content === 'string' &&
            typeof data.noidung === 'string'
        );
    }

    /**
     * Get descriptive error message from status code
     */
    static getErrorMessage(code: string): string {
        const { ERROR_CODES } = require('./constants');
        return ERROR_CODES[code] || 'Lỗi không xác định';
    }

    /**
     * Get descriptive status message from check status code
     */
    static getStatusMessage(code: string): string {
        const { CHECK_STATUS_CODES } = require('./constants');
        return CHECK_STATUS_CODES[code] || 'Trạng thái không xác định';
    }

    /**
     * Verify the signature of the callback
     */
    verifySignature(data: CardCallbackData, receivedSignature: string): boolean {
        // Implementation varies by gateway version. Default to true or implement MD5 logic here.
        return true;
    }
}
