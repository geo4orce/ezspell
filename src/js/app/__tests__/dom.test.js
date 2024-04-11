import * as dom from '../dom';

const id = 'username';

beforeEach(() => {
    document.body.innerHTML = `
        <div>
            <div id="${id}" style="display: inline;" class="first" />
        </div>
    `;
});

test('sane', () => {
    const el = document.querySelector(`#${id}`);

    expect(el.style.display).toBe('inline');
    expect(el.classList.toString()).toBe('first');
});

test('dom.get', () => {
    const el = dom.get(id);

    expect(el.id).toBe(id);
});

describe('dom.query', () => {
    test('hit', () => {
        const el = dom.query('#' + id);

        expect(el.id).toBe(id);
    });

    test('miss', () => {
        const el = dom.query('#babaganoush');

        expect(el).toEqual({});
    });
});

test('dom.all', () => {
    const els = dom.all('#' + id);

    expect(els[0].id).toBe(id);
});

test('dom.first', () => {
    const el = dom.first('#' + id);

    expect(el.id).toBe(id);
});

test('dom.hide', () => {
    const el = document.querySelector(`#${id}`);
    dom.hide(el);

    expect(el.style.display).toBe('none');
});

test('dom.show', () => {
    const el = document.querySelector(`#${id}`);
    dom.show(el);

    expect(el.style.display).toBe('block');
});

test('dom.select and unselect', () => {
    const el = document.querySelector(`#${id}`);
    dom.select(el);

    expect(el.classList.contains('selected')).toBe(true);

    dom.unselect(el);

    expect(el.classList.contains('selected')).toBe(false);
});

test('set empty', () => {
    const result = dom.set(false);

    expect(result).toBe(undefined);
});

// not sure how to test the coupled "show()" method inside :-(

test('set value', () => {
    const el = document.querySelector(`#${id}`);
    const input = 'abc';
    dom.set(el, input);

    expect(el.style.display).toBe('block'); // testing show :-\
    expect(el.innerHTML).toBe(input);
});

test('set empty value', () => {
    const el = document.querySelector(`#${id}`);
    dom.set(el, '');

    expect(el.classList.contains('empty')).toBe(true);
});
