export type CaseStudy = {
  slug: string;
  title: string;
  searchTitle: string; // the words people search for, one topic for each page
  summary: string;
  result: string;
  sections: { heading: string; body: string[] }[];
};

// Client names, call records and exact client error rates stay out of this file on purpose.
export const caseStudies: CaseStudy[] = [
  {
    slug: "evaluation",
    title: "The judge knew the facts and still got it wrong",
    searchTitle: "LLM as a judge for voice agent calls: case study",
    summary: "An LLM graded every call, and clients kept disputing the grades. Rewording the prompt failed three times. Changing the order in which the model had to think worked.",
    result: "About a third fewer wrong outcomes",
    sections: [
      {
        heading: "The problem",
        body: [
          "After each call, an evaluation prompt reads the transcript and records an outcome: promised to pay, refused, wrong number, call back later. Lenders act on that label, so a wrong one sends the wrong follow-up to a real person.",
          "A client sent back a batch of calls they disagreed with. I read every one by hand. In most of them the client was right.",
        ],
      },
      {
        heading: "What I tried first",
        body: [
          "I tightened the wording, three times. Each version fixed some calls and broke others, and none passed even half of its test calls.",
          "Reading the model's notes next to its answers showed why. The notes were correct. It had written down that the customer never agreed to a date, then chose \"promised to pay\" anyway. The knowledge was there; the decision was not tied to it.",
        ],
      },
      {
        heading: "What worked",
        body: [
          "I stopped describing outcomes and set an order. The judge now has to quote how the call closed before it may consider any payment outcome, then check the date against the allowed window, then choose the label. A step that fails removes the options after it.",
          "On the next test set that version got 78% of 27 calls right. The three reworded versions had scored between 25% and 47% on theirs.",
        ],
      },
      {
        heading: "How I measured it",
        body: [
          "A complaint list is not an error rate, because it holds only the calls somebody disliked. So I measured production twice: a random sample of 500 answered calls before the change, and every answered call over two days after it, almost two thousand. Each result carries its margin of error.",
          "The two periods had different calls, so this is strong evidence and not a controlled experiment. I say that whenever I share the number.",
        ],
      },
      {
        heading: "What I do now",
        body: [
          "Rules a program can check are checked by a program, and the model judges only what is left. I test every change against calls that used to pass, since a fix that breaks three others is not a fix. When two rewordings fail, I stop editing sentences and change the structure.",
        ],
      },
    ],
  },
  {
    slug: "human-transfer",
    title: "Knowing when to hand over to a person",
    searchTitle: "Voice bot to human handoff: case study",
    summary: "I built the transfer from bot to human, then found that some transferred calls were being recorded with no reason. The transcripts held the answer for most of them.",
    result: "13 of 13 visible hand-offs caught, no false alarms",
    sections: [
      {
        heading: "The problem",
        body: [
          "A customer who asks for a person should get one. But \"transfer me\" can also come from someone who picked up the wrong phone, and a bot that hands over too easily fills the queue with calls it should have closed.",
          "One early bot heard \"transfer me\" as \"I am busy\" and handed over only on the third request.",
        ],
      },
      {
        heading: "The rule",
        body: [
          "A live transfer needs an explicit request from the right person. Wrong numbers, relatives, do-not-disturb requests and abuse never lead to a transfer; each has its own ending. If the bot is the one suggesting a colleague, it books a callback, because the customer did not ask to wait in a queue.",
        ],
      },
      {
        heading: "Evaluating it",
        body: [
          "Some calls that the phone system had transferred were recorded with no transfer reason. I pulled 20 of them and read each transcript. In 13 the bot said it was connecting the customer. In the other 7 nothing in the text showed a transfer at all.",
          "Those 20 became the test. The new rule reads the hand-off line, or the last three things the bot said. Run over the transcripts, it caught all 13 and stayed silent on all 7.",
        ],
      },
      {
        heading: "What it taught me",
        body: [
          "The 7 silent calls cannot be fixed with a better prompt, because the evidence is not in the transcript. They need a flag from the phone platform. Knowing which failures belong to the prompt and which belong to the system saves weeks of rewording.",
        ],
      },
    ],
  },
  {
    slug: "observability",
    title: "From 600,000 calls to one cause",
    searchTitle: "Voice agent observability at scale: case study",
    summary: "On a platform that handles 400K to 600K calls a week, nobody can listen to them all. This is how I get from a bad number on a dashboard to the line that caused it.",
    result: "A repeatable path from metric to cause",
    sections: [
      {
        heading: "The problem",
        body: [
          "\"Fewer people are promising to pay this week\" can mean a prompt broke, the call list changed, the audio failed or it was a holiday. At this volume every theory has a few calls that seem to prove it.",
        ],
      },
      {
        heading: "The layers",
        body: [
          "Each layer answers a different question, so I go through them in order and stop when the cause is clear. Call records show where people drop off. Logs and traces show what the system did. The transcript shows what was said. The evaluation record shows how the judge read it.",
        ],
      },
      {
        heading: "The method",
        body: [
          "I split failed calls into groups by how they failed, and always add a group of calls that went well. Without that control, normal behaviour looks like a fault. Then I draw a sample from each group, read the transcripts and count.",
          "In one investigation more than a third of answered calls had no words from the customer. It was tempting to call that disinterest. The transcripts could not say whether people were quiet or their audio was lost, so the report said exactly that, and the question went to the team that owned the audio.",
        ],
      },
      {
        heading: "A cause it found",
        body: [
          "One bot accepted payment dates outside the allowed window about three times as often as two similar bots. The difference was in the prompt: the other two listed the allowed dates, and this one asked the model to work them out.",
        ],
      },
      {
        heading: "What it taught me",
        body: [
          "Search results are leads, not rates. I never report a percentage from a keyword filter, only from calls that were read, with the sample size beside it.",
        ],
      },
    ],
  },
  {
    slug: "voice-creation",
    title: "What a bot says after you interrupt it",
    searchTitle: "Handling voice agent interruptions: case study",
    summary: "Choosing a voice is the easy part. People judge a voice agent by what it does when they cut in, switch language or say \"hmm\".",
    result: "178 of 180 on interruption tests, up from 161",
    sections: [
      {
        heading: "The problem",
        body: [
          "People interrupt. After an interruption our bot either repeated the whole sentence or picked up in the middle of one, with half a clause that made no sense alone. Both sound like a machine.",
        ],
      },
      {
        heading: "Building the voice",
        body: [
          "I compared speech-to-text and text-to-speech models from Sarvam, Deepgram and ElevenLabs for ten languages, and set up language detection so a caller can switch in the middle of a call.",
          "Much of the work was small and only audible. \"Say it as letters\" made one voice read SMS as three separate sounds until I wrote it as a single word. Some Hindi letters were misread everywhere, so I banned the letter instead of chasing each word. Verb endings had to match a male or female voice.",
        ],
      },
      {
        heading: "Handling interruptions",
        body: [
          "I gave the bot three states for its last sentence. Asked: the question was finished, so the reply is an answer. Told: the statement was finished, so \"okay\" means \"I heard you\". Cut: it was interrupted, so it goes back to the first part the caller did not hear and says that part whole.",
        ],
      },
      {
        heading: "Testing it",
        body: [
          "I wrote the scoring guide before running anything, then compared the old and new instructions on 18 scenarios with the labels hidden. The new version scored higher and was 30% shorter.",
          "There are limits. It was one run per scenario, on a stronger model than production uses, and I wrote both the instructions and the guide. The next step is to replay the same scenarios several times on the production model.",
        ],
      },
    ],
  },
  {
    slug: "prompt-size",
    title: "Half the tokens, and the rule I lost",
    searchTitle: "Halving LLM prompt tokens safely: case study",
    summary: "Long prompts cost money and time on every call. Cutting them is simple. Proving that nothing important went with the words is the actual job.",
    result: "Evaluation prompt cut from about 5.7K to 3K tokens",
    sections: [
      {
        heading: "The problem",
        body: [
          "An evaluation prompt runs on every call, so each spare paragraph is paid for hundreds of thousands of times. Ours had grown by addition: every incident added a rule, and nobody removed one.",
        ],
      },
      {
        heading: "Making it smaller",
        body: [
          "I measured each section with the production model's own tokenizer, merged rules that said the same thing twice, and removed examples that repeated a rule already stated. Across the flows it went from between 5.4K and 6.1K tokens to between 3.0K and 3.1K.",
        ],
      },
      {
        heading: "Making it cacheable",
        body: [
          "A prompt cache works only while the beginning of the text stays identical. Our prompts had customer details scattered through them, so every call looked new. I moved every changing value to one block at the end, and the long part above it now stays the same from call to call.",
        ],
      },
      {
        heading: "The rule I lost",
        body: [
          "One rewrite dropped a language rule, and 67 prompts inherited the gap before it was found. Nothing had checked for it, because a missing rule raises no error.",
          "Since then a compression is not finished until every rule in the old version is matched to a line in the new one. That habit is now a check in Prompt Studio.",
        ],
      },
    ],
  },
];
