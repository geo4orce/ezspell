import * as opt from '../opt';

describe('opt', () => {

    test('get user', async () => {
        const user = await opt.getUser();
        expect(user.tier).toBe('ANONYMOUS');
    });

});
