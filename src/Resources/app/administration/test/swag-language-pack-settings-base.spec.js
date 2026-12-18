import { mount } from '@vue/test-utils';
import { createI18n } from 'vue-i18n';
import enGB from '../src/module/swag-language-pack-settings/snippet/en-GB.json';
import '../src/module/swag-language-pack-settings/page/swag-language-pack-settings-base/index.js';

async function createWrapper(settingsType) {
    // The harness mocks $t, which hides whether the named parameters reach the translation.
    const i18n = createI18n({
        legacy: false,
        locale: 'en-GB',
        messages: { 'en-GB': enGB },
        warnHtmlMessage: false,
    });

    return mount(await Shopware.Component.build('swag-language-pack-settings-base'), {
        global: {
            mocks: {
                $t: i18n.global.t,
            },
            provide: {
                acl: { can: () => true },
            },
            stubs: {
                'mt-card': { template: '<div><slot /></div>' },
                'mt-loader': true,
                'swag-pack-language-entry': true,
            },
        },
        props: {
            isLoading: false,
            packLanguages: [],
            settingsType,
        },
    });
}

describe('swag-language-pack-settings-base', () => {
    it('should link to the user profile in the administration description', async () => {
        const wrapper = await createWrapper('administration');
        const description = wrapper.get('.swag-language-pack-settings-base__description');

        expect(description.get('a[href="#/sw/profile/index"]').text()).toBe('user interface languages');
        expect(description.text()).not.toContain('{userInterfaceLanguageLink}');
    });
});
