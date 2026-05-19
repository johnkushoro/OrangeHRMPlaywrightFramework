export class TestCredentials {

    static getValidCredentials() {

        const username = process.env.VALID_USERNAME;
        const password = process.env.VALID_PASSWORD;

        if (!username || !password) {
            throw new Error(
                'Valid credentials not found. Please ensure VALID_USERNAME and VALID_PASSWORD are set in .env.test-data file'
            );
        }

        return { username, password };
    }

    static getInvalidCredentials() {

        const username = process.env.INVALID_USERNAME;
        const password = process.env.INVALID_PASSWORD;

        if (!username || !password) {
            throw new Error(
                'Invalid test credentials not found. Please ensure INVALID_USERNAME and INVALID_PASSWORD are set in .env.test-data file'
            );
        }

        return { username, password };
    }
}