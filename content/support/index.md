---
title: "Support and common questions"
description: "How to get help with Graph Modeler: what to include in your message, answers to common questions, and how to report a problem."
---

# Support

## Asking for help

Write to [support@graphmodeler.com](mailto:support@graphmodeler.com). It helps to include:

- What you were doing, and what you expected to happen.
- What happened instead, with the message if there was one.
- The **Support information** from the app's [About page](/docs/about/). The **Copy** button there puts it on the clipboard.
- The project file, if it is not private. Take out anything you do not want to share first.

## Questions people ask

### It says Graphviz was not found

Pictures, previews and the PNG, PDF or SVG files need a Graphviz. A copy is included with the app, and makes SVG pictures; PNG and PDF need the
full Graphviz, which is installed separately. See [The included Graphviz](/docs/builtin-graphviz/) and [Install Graphviz](/download/#install-graphviz).

- The **About** page shows which one the app found.
- After installing, press the button to look again, or restart the app.
- Everything that is not a picture works without it, and you can close the message with the cross on it.

### The picture in my PNG is stretched, and it is not on screen

This is how Graphviz draws, and it is described on the [Designer](/docs/designer/#pictures-in-nodes) page.

| Format | A picture in a node that is larger than it |
| --- | --- |
| SVG | Keeps its proportions. |
| PNG or PDF | Is scaled to fill the node. |

Scale both ways together (`imagescale=true`), or make the node the shape of the picture.

### Where did my published files go?

To the folder shown in the **Publish** section of the [left pane](/docs/left-pane/). It starts as the folder of the project file you opened or saved, or your Documents folder if there is none.

After a publish the files are listed there, and a click opens one.

### My query works in Excel and fails here

Queries run on SQLite, not on the database engine of Excel and Access, so some functions and habits differ.

The message of the failed line says what it did not understand, and the [SQL tab](/docs/sql/) page lists what is reproduced and what is not.

### Opening an SVG file asked me a question

The file contains script. That comes from the rules on the [SVG tab](/docs/svg/), which add the toolbar and the zoom.

::: warning Open it only if you trust the rules
The app asks before it opens a file that has script, because a browser will run it. Choose to open it only if you made the rules or trust whoever did.
:::

### What is this charge on my card statement?

A purchase of a Graph Modeler license appears as `POLAR*graph-modeler`, because Polar, which sells the licenses, takes the payment. The receipt Polar
sends shows the same name.

If you do not recognize a charge, write to [sales@graphmodeler.com](mailto:sales@graphmodeler.com) before you dispute it, as the [Refund Policy](/refunds/) asks.

### My license key is not accepted

Copy the whole key from Polar's customer portal, the page that **Access purchase** in your purchase email opens after the 6-digit code, with no spaces added.

| The message says | It means |
| --- | --- |
| The key is **not valid** | Polar does not know it. |
| It is **no longer active** | It was refunded or turned off. The program can still be used under the free [personal terms](/license/). |
| The server **could not be reached** | The internet, a firewall or a proxy; try again later. |

If you were charged and the key does not work, write to [sales@graphmodeler.com](mailto:sales@graphmodeler.com) with the name on the order. See
[Your license](/docs/about/#your-license).

### Can I change the colors of the app?

The app has a light theme and a dark one. The switch is **Dark mode**, with a moon, in the title bar, and it starts as your system's choice.

The picture of the graph keeps its own colors, which are the ones in your styles.

## Reporting a problem

If something does not do what this site says it does, that is worth a message even if it is small. Say which page said it.
