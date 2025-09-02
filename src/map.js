export default class ErrorRepository {
    constructor() {
        this.errorMap = new Map();

        this.errorMap.set(101, 'Critical error');
        this.errorMap.set(102, 'Network error');
        this.errorMap.set(103, 'Database error');
        this.errorMap.set(104, 'Unauthorized');
        this.errorMap.set(105, 'Invalid input');
        this.errorMap.set(106, 'Not found');
    }

    translate(code) {
        if (this.errorMap.has(code)) {
            return this.errorMap.get(code);
        } else {
            return 'Unknown error';
        }
    }
}