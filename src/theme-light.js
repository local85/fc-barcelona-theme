import colorConstants from "./colors.js"

export const theme_light = {
    name: "FC Barcelona - Light",
    colors: {
        "editor.background": colorConstants.barca_cream,
        "editor.foreground": colorConstants.barca_dark_bg,
        "editorPane.background": colorConstants.barca_cream,

        "activityBar.background": colorConstants.barca_cream,
        "activityBar.foreground": colorConstants.barca_dark_bg,
        "activityBarBadge.background": colorConstants.barca_red,
        "activityBarBadge.foreground": colorConstants.barca_white,

        "sideBar.background": colorConstants.barca_cream,
        "sideBar.foreground": colorConstants.barca_dark_bg,
        "sideBarTitle.foreground": colorConstants.barca_dark_bg,
        "sideBarSectionHeader.background": colorConstants.barca_cream,

        "titleBar.activeBackground": colorConstants.barca_cream,
        "titleBar.inactiveBackground": colorConstants.barca_cream,
        "titleBar.activeForeground": colorConstants.barca_dark_bg,

        "editorGroupHeader.tabsBackground": colorConstants.barca_cream,
        "tab.activeBackground": colorConstants.barca_cream,
        "tab.inactiveBackground": colorConstants.barca_cream,
        "tab.activeForeground": colorConstants.barca_blue,
        "tab.inactiveForeground": colorConstants.barca_grey,
        "tab.border": colorConstants.barca_cream,

        "statusBar.background": colorConstants.barca_red,
        "statusBar.foreground": colorConstants.barca_white,
        "statusBar.noFolderBackground": colorConstants.barca_red,

        "panel.background": colorConstants.barca_cream,
        "panelTitle.activeForeground": colorConstants.barca_dark_bg,
        "panelTitle.activeBorder": colorConstants.barca_dark_bg
    },
    tokenColors: [
        {
            name: "Comment",
            scope: [
                "comment",
                "punctuation.definition.comment"
            ],
            settings: {
                fontStyle: "italic",
                foreground: colorConstants.barca_grey
            }
        },
        {
            name: "Variables",
            scope: [
                "variable",
                "string constant.other.placeholder"
            ],
            settings: {
                foreground: colorConstants.barca_old_royal
            }
        },
        {
            name: "Colors",
            scope: [
                "constant.other.color"
            ],
            settings: {
                foreground: colorConstants.barca_dark_bg
            }
        },
        {
            name: "Invalid",
            scope: [
                "invalid",
                "invalid.illegal"
            ],
            settings: {
                foreground: colorConstants.barca_red_bright
            }
        },
        {
            name: "Keyword, Storage",
            scope: [
                "keyword",
                "storage.type",
                "storage.modifier"
            ],
            settings: {
                fontStyle: "bold italic",
                foreground: colorConstants.barca_red
            }
        },
        {
            name: "Operator, Misc",
            scope: [
                "keyword.control",
                "constant.other.color",
                "punctuation",
                "meta.tag",
                "punctuation.definition.tag",
                "punctuation.separator.inheritance.php",
                "punctuation.definition.tag.html",
                "punctuation.definition.tag.begin.html",
                "punctuation.definition.tag.end.html",
                "punctuation.section.embedded",
                "keyword.other.template",
                "keyword.other.substitution"
            ],
            settings: {
                foreground: colorConstants.barca_blue
            }
        },
        {
            name: "Tag",
            scope: [
                "entity.name.tag",
                "meta.tag.sgml",
                "markup.deleted.git_gutter"
            ],
            settings: {
                foreground: colorConstants.barca_dark_bg
            }
        },
        {
            name: "Function, Special Method",
            scope: [
                "entity.name.function",
                "meta.function-call",
                "variable.function",
                "support.function",
                "keyword.other.special-method"
            ],
            settings: {
                foreground: colorConstants.barca_mango_orange
            }
        },
        {
            name: "Block Level Variables",
            scope: [
                "meta.block variable.other"
            ],
            settings: {
                foreground: colorConstants.barca_blue_muted
            }
        },
        {
            name: "Other Variable, String Link",
            scope: [
                "support.other.variable",
                "string.other.link"
            ],
            settings: {
                foreground: colorConstants.barca_blue
            }
        },
        {
            name: "Number, Constant, Function Argument, Tag Attribute, Embedded",
            scope: [
                "constant.numeric",
                "constant.language",
                "support.constant",
                "constant.character",
                "constant.escape",
                "variable.parameter",
                "keyword.other.unit",
                "keyword.other"
            ],
            settings: {
                foreground: colorConstants.barca_mamba_purple
            }
        },
        {
            name: "String, Symbols, Inherited Class, Markup Heading",
            scope: [
                "string",
                "constant.other.symbol",
                "constant.other.key",
                "entity.other.inherited-class",
                "markup.heading",
                "markup.inserted.git_gutter",
                "meta.group.braces.curly constant.other.object.key.js string.unquoted.label.js"
            ],
            settings: {
                foreground: colorConstants.barca_red
            }
        },
        {
            name: "Class, Support",
            scope: [
                "entity.name",
                "support.type",
                "support.class",
                "support.other.namespace.use.php",
                "meta.use.php",
                "support.other.namespace.php",
                "markup.changed.git_gutter",
                "support.type.sys-types"
            ],
            settings: {
                foreground: colorConstants.barca_old_royal
            }
        },
        {
            name: "Entity Types",
            scope: [
                "support.type"
            ],
            settings: {
                foreground: colorConstants.barca_dark_bg
            }
        },
        {
            name: "CSS Class and Support",
            scope: [
                "source.css support.type.property-name",
                "source.sass support.type.property-name",
                "source.scss support.type.property-name",
                "source.less support.type.property-name",
                "source.stylus support.type.property-name",
                "source.postcss support.type.property-name"
            ],
            settings: {
                foreground: colorConstants.barca_blue
            }
        },
        {
            name: "Sub-methods",
            scope: [
                "entity.name.module.js",
                "variable.import.parameter.js",
                "variable.other.class.js"
            ],
            settings: {
                foreground: colorConstants.barca_red_bright
            }
        },
        {
            name: "Language methods",
            scope: [
                "variable.language"
            ],
            settings: {
                fontStyle: "italic",
                foreground: colorConstants.barca_red
            }
        },
        {
            name: "entity.name.method.js",
            scope: [
                "entity.name.method.js"
            ],
            settings: {
                fontStyle: "italic",
                foreground: colorConstants.barca_old_royal
            }
        },
        {
            name: "meta.method.js",
            scope: [
                "meta.class-method.js entity.name.function.js",
                "variable.function.constructor"
            ],
            settings: {
                foreground: colorConstants.barca_old_royal
            }
        },
        {
            name: "Attributes",
            scope: [
                "entity.other.attribute-name"
            ],
            settings: {
                foreground: colorConstants.barca_mamba_purple
            }
        },
        {
            name: "HTML Attributes",
            scope: [
                "text.html.basic entity.other.attribute-name.html",
                "text.html.basic entity.other.attribute-name"
            ],
            settings: {
                fontStyle: "italic",
                foreground: colorConstants.barca_blue_muted
            }
        },
        {
            name: "CSS Classes",
            scope: [
                "entity.other.attribute-name.class"
            ],
            settings: {
                foreground: colorConstants.barca_old_royal
            }
        },
        {
            name: "CSS ID's",
            scope: [
                "source.sass keyword.control"
            ],
            settings: {
                foreground: colorConstants.barca_blue
            }
        },
        {
            name: "Inserted",
            scope: [
                "markup.inserted"
            ],
            settings: {
                foreground: colorConstants.barca_old_royal
            }
        },
        {
            name: "Deleted",
            scope: [
                "markup.deleted"
            ],
            settings: {
                foreground: colorConstants.barca_red_bright
            }
        },
        {
            name: "Changed",
            scope: [
                "markup.changed"
            ],
            settings: {
                foreground: colorConstants.barca_mango_orange
            }
        },
        {
            name: "Regular Expressions",
            scope: [
                "string.regexp"
            ],
            settings: {
                foreground: colorConstants.barca_blue
            }
        },
        {
            name: "Escape Characters",
            scope: [
                "constant.character.escape"
            ],
            settings: {
                foreground: colorConstants.barca_blue
            }
        },
        {
            name: "URL",
            scope: [
                "*url*",
                "*link*",
                "*uri*"
            ],
            settings: {
                fontStyle: "underline"
            }
        },
        {
            name: "Decorators",
            scope: [
                "tag.decorator.js entity.name.tag.js",
                "tag.decorator.js punctuation.definition.tag.js"
            ],
            settings: {
                fontStyle: "italic",
                foreground: colorConstants.barca_mamba_purple
            }
        },
        {
            name: "ES7 Bind Operator",
            scope: [
                "source.js constant.other.object.key.js string.unquoted.label.js"
            ],
            settings: {
                fontStyle: "italic",
                foreground: colorConstants.barca_red_bright
            }
        },
        {
            name: "JSON Key - Level 0",
            scope: [
                "source.json meta.structure.dictionary.json support.type.property-name.json"
            ],
            settings: {
                foreground: colorConstants.barca_blue
            }
        },
        {
            name: "JSON Key - Level 1",
            scope: [
                "source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json"
            ],
            settings: {
                foreground: colorConstants.barca_red
            }
        },
        {
            name: "JSON Key - Level 2",
            scope: [
                "source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json"
            ],
            settings: {
                foreground: colorConstants.barca_old_royal
            }
        },
        {
            name: "JSON Key - Level 3",
            scope: [
                "source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json"
            ],
            settings: {
                foreground: colorConstants.barca_mamba_purple
            }
        },
        {
            name: "JSON Key - Level 4",
            scope: [
                "source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json"
            ],
            settings: {
                foreground: colorConstants.barca_blue_muted
            }
        },
        {
            name: "JSON Key - Level 5",
            scope: [
                "source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json"
            ],
            settings: {
                foreground: colorConstants.barca_dark_bg
            }
        },
        {
            name: "JSON Key - Level 6",
            scope: [
                "source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json"
            ],
            settings: {
                foreground: colorConstants.barca_red_bright
            }
        },
        {
            name: "JSON Key - Level 7",
            scope: [
                "source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json"
            ],
            settings: {
                foreground: colorConstants.barca_mamba_purple
            }
        },
        {
            name: "JSON Key - Level 8",
            scope: [
                "source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json"
            ],
            settings: {
                foreground: colorConstants.barca_old_royal
            }
        },
        {
            name: "Markdown - Plain",
            scope: [
                "text.html.markdown",
                "punctuation.definition.list_item.markdown"
            ],
            settings: {
                foreground: colorConstants.barca_dark_bg
            }
        },
        {
            name: "Markdown - Markup Raw Inline",
            scope: [
                "text.html.markdown markup.inline.raw.markdown"
            ],
            settings: {
                foreground: colorConstants.barca_mamba_purple
            }
        },
        {
            name: "Markdown - Markup Raw Inline Punctuation",
            scope: [
                "text.html.markdown markup.inline.raw.markdown punctuation.definition.raw.markdown"
            ],
            settings: {
                foreground: colorConstants.barca_grey
            }
        },
        {
            name: "Markdown - Heading",
            scope: [
                "markdown.heading",
                "markup.heading | markup.heading entity.name",
                "markup.heading.markdown punctuation.definition.heading.markdown"
            ],
            settings: {
                foreground: colorConstants.barca_blue
            }
        },
        {
            name: "Markup - Italic",
            scope: [
                "markup.italic"
            ],
            settings: {
                fontStyle: "italic",
                foreground: colorConstants.barca_red
            }
        },
        {
            name: "Markup - Bold",
            scope: [
                "markup.bold",
                "markup.bold string"
            ],
            settings: {
                fontStyle: "bold",
                foreground: colorConstants.barca_dark_bg
            }
        },
        {
            name: "Markup - Bold-Italic",
            scope: [
                "markup.bold markup.italic",
                "markup.italic markup.bold",
                "markup.quote markup.bold",
                "markup.bold markup.italic string",
                "markup.italic markup.bold string",
                "markup.quote markup.bold string"
            ],
            settings: {
                fontStyle: "bold",
                foreground: colorConstants.barca_dark_bg
            }
        },
        {
            name: "Markup - Underline",
            scope: [
                "markup.underline"
            ],
            settings: {
                fontStyle: "underline",
                foreground: colorConstants.barca_blue
            }
        },
        {
            name: "Markdown - Blockquote",
            scope: [
                "markup.quote punctuation.definition.blockquote.markdown"
            ],
            settings: {
                foreground: colorConstants.barca_grey
            }
        },
        {
            name: "Markup - Quote",
            scope: [
                "markup.quote"
            ],
            settings: {
                fontStyle: "italic"
            }
        },
        {
            name: "Markdown - Link",
            scope: [
                "string.other.link.title.markdown"
            ],
            settings: {
                foreground: colorConstants.barca_blue
            }
        },
        {
            name: "Markdown - Link Description",
            scope: [
                "string.other.link.description.title.markdown"
            ],
            settings: {
                foreground: colorConstants.barca_mamba_purple
            }
        },
        {
            name: "Markdown - Link Anchor",
            scope: [
                "constant.other.reference.link.markdown"
            ],
            settings: {
                foreground: colorConstants.barca_old_royal
            }
        },
        {
            name: "Markup - Raw Block",
            scope: [
                "markup.raw.block"
            ],
            settings: {
                foreground: colorConstants.barca_mamba_purple
            }
        },
        {
            name: "Markdown - Raw Block Fenced",
            scope: [
                "markup.raw.block.fenced.markdown"
            ],
            settings: {
                foreground: colorConstants.barca_cream
            }
        },
        {
            name: "Markdown - Fenced Bode Block",
            scope: [
                "punctuation.definition.fenced.markdown"
            ],
            settings: {
                foreground: colorConstants.barca_cream
            }
        },
        {
            name: "Markdown - Fenced Bode Block Variable",
            scope: [
                "markup.raw.block.fenced.markdown",
                "variable.language.fenced.markdown",
                "punctuation.section.class.end"
            ],
            settings: {
                foreground: colorConstants.barca_dark_bg
            }
        },
        {
            name: "Markdown - Fenced Language",
            scope: [
                "variable.language.fenced.markdown"
            ],
            settings: {
                foreground: colorConstants.barca_grey
            }
        },
        {
            name: "Markdown - Separator",
            scope: [
                "meta.separator"
            ],
            settings: {
                fontStyle: "bold",
                foreground: colorConstants.barca_grey
            }
        },
        {
            name: "Markup - Table",
            scope: [
                "markup.table"
            ],
            settings: {
                foreground: colorConstants.barca_dark_bg
            }
        }
    ]
}
