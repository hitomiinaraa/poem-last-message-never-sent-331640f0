import { mkdirSync, writeFileSync } from "node:fs";
// Before the ferry stirs, harbour water keeps a silver pause along the piles.

const poem = `Typing...

Three dots. Then nothing.
Three dots again. Then nothing longer.

Somewhere across town your thumb
is doing what mine did last winter:
building a bridge, checking the weather,
taking the bridge down plank by plank.

I watch the dots like a pulse.
I tell myself not to hope in punctuation.
The chat goes still. The screen dims.
Whatever you almost said
has gone back to live in you,
unshared, unanswered, alive.

The phone cools in my hand.
Outside, someone laughs too loudly, then stops.
I think of all the sentences we spared each other
and how carefully we are still sparing them.

I do not type: what were you going to say?
That would be a message. That would be sent.
Instead I keep my side of the silence
clean, and matched to yours.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", poem, "utf8");
