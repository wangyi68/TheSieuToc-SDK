export const BASE_URL = 'https://thesieutoc.net/';

export const ERROR_CODES: Record<string, string> = {
    '54': 'Chưa Nhập API key',
    '1': 'Sai Thông Tin API',
    '3': 'Tài khoản đã bị khóa',
    '-1089': 'Thẻ Đang Bảo Trì',
    '2': 'Thẻ đã được sử dụng trên hệ thống',
    '56': 'Chưa Nhập Seri',
    '55': 'Chưa Nhập Mã Thẻ',
    '52': 'Chưa Chọn Mệnh Giá',
    '00': 'Thẻ đã gửi lên hệ thống chờ xử lý!',
    '47': 'Lỗi không xác định',
};

export const CHECK_STATUS_CODES: Record<string, string> = {
    '00': 'Thẻ thành công',
    '99': 'Thẻ sai mệnh giá',
    '-10': 'Thẻ sai',
    '-9': 'Thẻ chờ duyệt',
    '2': 'Lỗi không kiểm tra được!',
};
