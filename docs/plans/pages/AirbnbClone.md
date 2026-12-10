---
kind: page
site: AirbnbClone
revision: 2
status: approved
source_ref: my-docs/specs/plan.md; my-docs/specs/spec.md; https://www.figma.com/design/hQq9sd71SnG9O0PRSZb7Rq/Airbnb-UI-Kit--Community-?node-id=321-2666
facts_complete: true
open_questions: 0
---

# Website assembly plan

```page-spec
{
  "title": "Airbnb Clone",
  "locale": "en",
  "catalog": {
    "Button": {
      "codeHash": "7fe04d3dd4b4c23cc486ae6eab6afc9d25b96fabf587bc7a2594908e48269f6d",
      "cssHash": "6aa015f60adc2ce1fb32e2cb61e49ad8357aa7d703c7ed7bd80af83b73aa57f9",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "bcc08ad7a8713b6c1cca8963a9b905c37524833ec272ccd69d1f70969da3f9b3"
    },
    "Card": {
      "codeHash": "1c24002dc3cb553f3f1a7bfdad405555fbfcebda85f39b1846ab54f7b8410e45",
      "cssHash": "cf37ed0d1d96820ca6842a82f9d3cb6d0c6fc33c274d301f8d7b631a38a14ef3",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "bcc08ad7a8713b6c1cca8963a9b905c37524833ec272ccd69d1f70969da3f9b3"
    },
    "Tag": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "bcc08ad7a8713b6c1cca8963a9b905c37524833ec272ccd69d1f70969da3f9b3"
    },
    "Tabs": {
      "codeHash": "17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4",
      "cssHash": "0a09328c73b881c3275b61a03e9b0608101c65241adda164c5ffa3901f110398",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "bcc08ad7a8713b6c1cca8963a9b905c37524833ec272ccd69d1f70969da3f9b3"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "bcc08ad7a8713b6c1cca8963a9b905c37524833ec272ccd69d1f70969da3f9b3"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "bcc08ad7a8713b6c1cca8963a9b905c37524833ec272ccd69d1f70969da3f9b3"
    },
    "Link": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "bcc08ad7a8713b6c1cca8963a9b905c37524833ec272ccd69d1f70969da3f9b3"
    },
    "IconButton": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "bcc08ad7a8713b6c1cca8963a9b905c37524833ec272ccd69d1f70969da3f9b3"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "evidence": "my-docs/inbox/page-1-home.md, Figma node 321:2666",
      "responsive": "Desktop only, 1440px",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "logo",
              "component": "Link",
              "props": { "href": "/" }
            },
            {
              "id": "search",
              "component": "Search",
              "props": { "label": "Search" }
            },
            {
              "id": "become-host",
              "component": "Link",
              "props": { "href": "#" },
              "children": ["Become a Host"]
            },
            {
              "id": "globe-button",
              "component": "IconButton",
              "props": { "label": "Language", "variant": "ghost" }
            },
            {
              "id": "menu-button",
              "component": "IconButton",
              "props": { "label": "Menu", "variant": "ghost" }
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "hero-background",
              "image": "Home Hero Banner",
              "alt": "Hero background photo"
            },
            {
              "id": "hero-title",
              "component": "Text",
              "props": { "as": "h1" },
              "children": ["Start Your Trip with Airbnb"]
            },
            {
              "id": "service-tabs",
              "component": "Tabs",
              "props": {
                "items": [
                  { "id": "all", "label": "All" },
                  { "id": "homes", "label": "Homes" },
                  { "id": "hotels", "label": "Hotels" },
                  { "id": "experiences", "label": "Experiences" },
                  { "id": "services", "label": "Services" }
                ]
              }
            },
            {
              "id": "search-bar",
              "component": "Search",
              "props": { "label": "Search destinations" }
            }
          ]
        },
        {
          "id": "reservations",
          "items": [
            {
              "id": "reservations-title",
              "component": "Text",
              "props": { "as": "h2" },
              "children": ["Your reservations"]
            },
            {
              "id": "reservations-row",
              "component": "Card",
              "props": { "cardType": "reservation" }
            }
          ]
        },
        {
          "id": "stays",
          "items": [
            {
              "id": "stays-title",
              "component": "Text",
              "props": { "as": "h2" },
              "children": ["Stay in Seoul"]
            },
            {
              "id": "chips",
              "component": "Tag",
              "props": {}
            },
            {
              "id": "stays-grid",
              "component": "Card",
              "props": { "cardType": "default" }
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspiration-title",
              "component": "Text",
              "props": { "as": "h2" },
              "children": ["Inspiration for future getaways"]
            },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "items": [
                  { "id": "popular", "label": "Popular" },
                  { "id": "arts", "label": "Arts & culture" },
                  { "id": "beach", "label": "Beach" },
                  { "id": "mountains", "label": "Mountains" },
                  { "id": "outdoors", "label": "Outdoors" },
                  { "id": "things", "label": "Things to do" },
                  { "id": "tips", "label": "Travel tips & inspiration" },
                  { "id": "apartments", "label": "Airbnb-friendly apartments" }
                ]
              }
            },
            {
              "id": "show-more",
              "component": "Button",
              "props": { "variant": "secondary" },
              "children": ["Show more"]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-columns",
              "component": "Text",
              "children": ["Support", "Hosting", "Airbnb"]
            },
            {
              "id": "footer-copyright",
              "component": "Text",
              "children": ["© 2026 Airbnb, Inc."]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "maxWidth": "1440px",
          "margin": "0 auto"
        }
      },
      "media": [
        {
          "id": "Home Hero Banner",
          "src": "my-assets/images/Home Hero Banner.png"
        }
      ]
    }
  ]
}
```
