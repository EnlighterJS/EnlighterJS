// ----------------------------------------------------------------------
// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.
// --
// Copyright 2016-2018 Andi Dittrich <https://andidittrich.de>
// ----------------------------------------------------------------------

// Generic Rules/Regex
import _language_common_rules from './rulesets/generic';
import {generic} from './generic';

import _token from '../engine/token';
import _microTokenizer from '../engine/micro-tokenizer';

// BASIC Language Pattern
// Author: [Neil Vass]
// --
export class basic extends generic{

    // language aliases
    static alias(){
        return ['bas'];
    }

    setupLanguage() {

        this.rules = [
            // strings
            _language_common_rules.dqStrings,
            
            // Line numbers
            {
                regex: /^\s*(\d+)/gm,
                type: 'c1'
            },

            // REM comments
            {
                regex: /(?:^|\b)(rem(.*)?)$/gim,
                type: 'c0'
            },

            // control keywords
            {
                regex: /\b(run|list|new|load|save|verify|clr|cont|stop|end|goto|gosub|return|on|if|then|for|to|step|next)\b/gi,
                type: 'k1'
            },

            // keywords
            {
                regex: /\b(print#|input#|get#|print|tab|spc|pos|input|get|open|close|cmd|poke|peek|sys|usr|wait|let|dim|data|read|restore|def|fn)\b/gi,
                type: 'k0'
            },

            // functions, operators, system variables
            {
                regex: /\b(abs|atn|cos|exp|int|log|rnd|sgn|sin|sqr|tan|asc|chr\$|left\$|mid\$|right\$|len|str\$|val|and|or|not|ti|time|ti\$|time\$|st|status|fre)\b/g,
                type: 'k3'
            },

            // numbers
            _language_common_rules.int,
            _language_common_rules.floats,

            // brackets
            _language_common_rules.brackets
        ];
    }
}