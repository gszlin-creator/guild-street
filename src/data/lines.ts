import type { ArchetypeId } from './personalities'
import type { SpeciesId } from './species'

export const INTRO: Record<SpeciesId, string[]> = {
  goblin: [
    '{name} patched the roof and did not ask what the job paid. Nobody else had stayed.',
    '{name} was sleeping by the cold forge when you arrived, knife under one hand.',
  ],
  human: [
    '{name} came up the street with a careful pack and a name that fits on a ledger line.',
    '{name} has family in the market and a habit of counting doors.',
  ],
  burrowkin: [
    '{name} talks about meals the way other people talk about weather, and will not leave a friend on a stair.',
    '{name} arrived dusty, cheerful, and already asking where the kitchen was.',
  ],
  corvi: [
    '{name} knows three rumours about you and will trade a fourth for anything shiny.',
    '{name} perches more than sits, and notices coins before faces.',
  ],
  mirefolk: [
    '{name} speaks softly, blinks slowly, and trusts a tonic more than a speech.',
    '{name} smells faintly of marsh tea and does not mind the damp.',
  ],
  stonebound: [
    '{name} answers a question after everyone else has finished a second one. Townsfolk shorten the name.',
    '{name} remembers a street that Kesh built over, and is patient about being believed.',
  ],
}

type BarkSet = Record<'supply' | 'extraction' | 'support' | 'retreat' | 'cope' | 'home', string[]>

export const BARKS: Record<ArchetypeId, BarkSet> = {
  bold: {
    supply: ['The lamp can wait. If you send anything, send something with an edge.', 'We’re going down another flight. Oil would be polite. A blade would be better.'],
    extraction: ['It’s uglier than I told you. I’m not leaving yet, but I’m saying it out loud.', 'Tell me to come home or tell me to finish it. Don’t tell me to be careful.'],
    support: ['If there’s a named thing on the next stair, I want another pair of hands.', 'A scout’s word would do. A hired arm would do better.'],
    retreat: ['Even bold has a floor it will not buy.', 'That was enough stair for one night.'],
    cope: ['We’ll make do. It will just be louder.', 'Fine. We go on with what we carried in.'],
    home: ['Back. Bruised, and not sorry.', 'The street looks offensively dry. I like it.'],
  },
  cautious: {
    supply: ['The oil is low and the stairs are slick. I would rather not learn what that means.', 'Send a meal or a tonic before the lamp starts to gutter.'],
    extraction: ['This is the part where sensible people turn around.', 'I can see the next landing. I do not like it.'],
    support: ['If we are going on, I want someone who has seen the next room.', 'A healer’s bottle would change my mind. Cheaply, I hope.'],
    retreat: ['The lamp was guttering, and that was enough of a sign.', 'I said I would stop, and I have stopped.'],
    cope: ['We’ll ration it. The run gets shorter, not braver.', 'No cart, then. We keep a wall at our backs.'],
    home: ['Home. I counted everyone twice.', 'Dry socks first. Stories after.'],
  },
  greedy: {
    supply: ['There’s a glint under the slime. I can reach it if the lamp holds.', 'Send oil. There is a chest pretending to be a rock.'],
    extraction: ['I am not dying for a chest. I am also not leaving it politely.', 'Say the word and we stuff our pockets on the way up.'],
    support: ['Hire me a pair of eyes. I think the good pile is past the trap.', 'A mercenary can carry. I’ll decide what is worth carrying.'],
    retreat: ['The next chest was not worth the teeth on it.', 'I have enough. Enough is a kind of courage.'],
    cope: ['We’ll take the easy pockets and leave the argument.', 'Less loot, then. I will complain the whole way home.'],
    home: ['I didn’t drop anything. Check if you like.', 'The market will pretend it isn’t interested. It is.'],
  },
  loyal: {
    supply: ['We’re sharing one tonic between too many hands.', 'If the cart can carry a meal, someone back here needs it more than I do.'],
    extraction: ['I’m not coming up while anyone is still on the lower step.', 'Get us out together, or don’t bother sorting us.'],
    support: ['Send help for the slowest of us, not the loudest.', 'A healer would let me stop counting breaths.'],
    retreat: ['We left as a group. That was the whole point.', 'No one stays behind to be brave alone.'],
    cope: ['We’ll share what’s left and keep the pace honest.', 'No rescue, then. We look after our own and we shorten the route.'],
    home: ['All of us. That’s the report.', 'Put the kettle on. I’ll sit where I can see the door.'],
  },
  glory: {
    supply: ['Keep the extra bread. If you send anything, send word of the crowned thing.', 'Supplies are for people who plan to wander. I plan to arrive.'],
    extraction: ['Don’t pull me off a stair I haven’t finished.', 'If it’s the King down there, I want the credit and the way out planned.'],
    support: ['This is the floor with a name. Send me an edge.', 'A scouting report before the throne room. I dislike surprises that aren’t mine.'],
    retreat: ['The story works better if I live to tell it.', 'That was not the stair worth a ballad.'],
    cope: ['We skip the side rooms and we still get the ending. A thinner ending.', 'No help, then. I’ll make it look intended.'],
    home: ['Put it in the book that I came back.', 'The King can wait one night. I can’t.'],
  },
  hothead: {
    supply: ['Someone ate the last meal on the stair. Send another before I start a vote.', 'I don’t need a lecture. I need oil and a sharper knife.'],
    extraction: ['I’m fine. The wall I hit is less fine.', 'If you send a rescue, tell them to keep up.'],
    support: ['Send a mercenary who doesn’t talk much.', 'I will start the fight. Someone else can finish the thinking.'],
    retreat: ['I’m leaving because the floor gave up, not because I did.', 'This is a tactical stomp back up the stairs.'],
    cope: ['We go on. Angrier, and a bit poorer.', 'No supplies. I’ll use enthusiasm. It has limits.'],
    home: ['Don’t start. I already know what I look like.', 'Tell the tavern I’m not sorry. Tell the cook I am hungry.'],
  },
  tinkerer: {
    supply: ['I need a hinge, or oil, or a very long stick. Food is a distant third.', 'There’s a wire I can shame if the lamp lasts another minute.'],
    extraction: ['The trap is cleverer than the rats. That’s not a comfort.', 'I can open this, or we can leave it closed and alive.'],
    support: ['A scout’s sketch of the next landing would save me an hour.', 'If you send a healer, send them with steady hands.'],
    retreat: ['I do not like a mechanism I haven’t heard the end of.', 'We turned back. The lock can keep its secret.'],
    cope: ['I’ll go slower and touch less. The pockets will notice.', 'No extra parts, then. I still have string.'],
    home: ['I brought a hinge and all my fingers.', 'The interesting door is still down there. That’s a promise, not a threat.'],
  },
  sunny: {
    supply: ['Still smiling, still damp. A meal would keep it that way.', 'We’re all right. A tonic would make us righter.'],
    extraction: ['It’s got a bit real down here. I can joke, or we can leave. Both is allowed.', 'Nobody is panicking. I would like that to remain true.'],
    support: ['A friendly face with a bandage would do more than a speech.', 'If you hire help, hire someone who laughs. The echo is grim.'],
    retreat: ['We left while everyone could still laugh about it.', 'Tomorrow’s stair will still be there. That’s the cheerful view.'],
    cope: ['We’ll share, we’ll sing badly, and we’ll take the smaller purse.', 'No cart. The company’s still good.'],
    home: ['Kettle. Stools. Us. In that order.', 'I told them it would be fine. Don’t make me a liar at supper.'],
  },
}

export const SPECIES_ASIDE: Record<SpeciesId, string> = {
  goblin: 'The tunnels fit a goblin. They do not fit the rats.',
  human: 'A human learns these stairs by the blisters.',
  burrowkin: 'Burrowkin don’t leave a hole half-dug, or a friend half-down.',
  corvi: 'A corvi can hear a coin decide to be lost.',
  mirefolk: 'The damp is a cousin. The teeth in it are not.',
  stonebound: 'Stone remembers this cellar. The rest of the party only visits.',
}
