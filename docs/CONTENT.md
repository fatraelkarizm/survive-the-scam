# Game script

Generated from `js/content.js` by `npm run content`. Do not edit by hand: change `content.js` and regenerate.

**For P1:** check every "rule" line, law, number and piece of password advice. Mark issues in the group chat with the day and line.

Player starts with $2,000 savings and 3 security locks.

## Start and end questions

1. **Which of these is the biggest red flag in a message or call?** _(Gartner: recognise)_
   - It has an official-looking logo
   - It pushes you to act right now ✓
   - It uses your full name
   - I'm not sure
2. **You lost $50 to an online scam. What do you do?** _(Gartner: choose to report)_
   - Stay quiet, it's a small amount
   - Report it as soon as possible ✓
   - Wait a few days to see if it comes back
   - I'm not sure
3. **In Malaysia, which number do you call straight after a scam transfer?** _(Gartner: know how)_
   - 999
   - 997 ✓
   - 112
   - I'm not sure

Rating: How useful was this game for you? (1 = Not useful, 5 = Very useful)

## Day 1 · Monday · Pause

Starts at: **phone** · cue: "Your phone is ringing. An unknown number." · speaker: **hafiz** (call)

**Insp. Hafiz (says Bukit Aman)** · +60 3-2266 ••••

> A parcel in your name was stopped at KLIA. It contained drugs and fake passports.
>
> You are now a suspect. To prove your money is clean, transfer your savings to a Bank Negara safe account today.
>
> This is a confidential investigation. Do not tell anyone.

_What do you do?_

| Choice | Points | Effect | Consequence |
|---|---|---|---|
| Do what he says and transfer the money | 0 | −$1200 | **Your savings are gone.** The "safe account" belonged to a scammer. The inspector stops answering, and the money has already moved through three other accounts. |
| Ask for his badge number first | 0 | – | **He has an answer ready.** He reads out a badge number without missing a beat and sends a photo of a warrant. Scammers prepare fake proof. You are still on the line, still under pressure. |
| Hang up and call 997 myself | 1 | – | **You stopped it.** The National Scam Response Centre confirms it is a well-known "Macau scam". No parcel, no case, no safe account. |

**Why (Aina explains)**

- Red flag: A stranger on the phone wants you to move money and keep it secret.
- Trick: Authority and fear
- Right move: Hang up. Call 997 or the police on a number you looked up yourself.
- Rule: Police and Bank Negara never ask you to move money into a "safe account".

## Day 2 · Tuesday · Pause

Starts at: **phone** · cue: "Ping! A Telegram message from a stranger." · speaker: **jess** (chat)

**Jobs4Students MY** · Telegram · not in your contacts

> Hi! Easy part-time job for students 🙂
>
> Earn $500 a week. Just lend us your bank account to receive company payments.
>
> No account? Send a selfie holding your passport and we open one for you.

_How do you reply?_

| Choice | Points | Effect | Consequence |
|---|---|---|---|
| Accept, easy money | 0 | −$700 | **Your account is frozen.** Stolen money from scam victims flowed through your account. The bank freezes it, and the police contact you as a suspect. |
| Ask a friend first | 0 | – | **Better, but not enough.** Your friend is not sure either and says "maybe it is fine". Asking was smarter than saying yes, but the safe answer is a clear no. |
| Ignore it and report the account | 1 | – | **Blocked and reported.** You report and block the account in Telegram. Your bank account and your passport stay yours. |

**Why (Aina explains)**

- Red flag: Money for doing nothing, in exchange for your bank account or ID.
- Trick: Greed
- Right move: Never lend your bank account, card or ID. Block and report the sender.
- Rule: Letting others use your account (a "mule account") is an offence under Penal Code s.424B, even if you "only lent" it.

## Day 3 · Wednesday · Check

Starts at: **laptop** · cue: "New email on your laptop: URGENT." · shown as a card

**USM eLearn Support <support@elearn-usm-verify.com>** · Subject: Your eLearn account is suspended

> We detected unusual activity on your account.
>
> Your eLearn account and all your courses will be deleted in 24 hours.
>
> [ Verify my account ] → elearn-usm-verify.com/login

_What do you do?_

| Choice | Points | Effect | Consequence |
|---|---|---|---|
| Click the button and log in | 0 | -1 lock | **Nothing happened. Or so it seemed..** The page looked exactly like eLearn. You typed your USM ID and password and it "reloaded". Remember that password. It matters tomorrow. |
| Forward it to friends to warn them | 0 | -1 lock | **Two friends clicked it.** Your warning still carried the link. Two classmates trusted it because it came from you, and logged in. |
| Check the sender and open eLearn myself | 1 | – | **Fake domain spotted.** The sender is elearn-usm-verify.com, not usm.my. You type the eLearn address yourself: your account is fine. You report the email to USM IT. |

**Why (Aina explains)**

- Red flag: A deadline, plus a sender address that does not end in usm.my.
- Trick: Urgency
- Right move: Check the domain. Open the site by typing the address yourself. Report the email to USM IT.
- Rule: Phishing pages copy real logins perfectly. The address bar is the only part they cannot fake.

## Day 4 · Thursday · Lock

### Version: takeover (if Day 3 = "login")

Starts at: **phone** · cue: "Your phone will not stop buzzing. Security alerts." · shown as a card

**Instagram & Google** · 07:42

> Instagram: Your password was changed. If this wasn't you, secure your account.
>
> Google: New sign-in to your account from an unknown device.
>
> You used your eLearn password on both.

_Your accounts are being taken over. What now?_

| Choice | Points | Effect | Consequence |
|---|---|---|---|
| Reset my Instagram password only | 0 | -1 lock | **Gmail is still theirs.** The attacker keeps your Gmail and uses it to reset your other accounts, one by one. |
| Change every password and turn on MFA | 1 | +1 lock | **Doors locked.** New, different passwords everywhere, and MFA on. The old password now opens nothing. |

### Version: reuse (everyone else)

Starts at: **door** · cue: "Your roommate is at the door with a question." · speaker: **kai**

**Your roommate** · WhatsApp

> Quick q 😅 do you use the same password for everything?
>
> Mine is Penang2026! on every app. Way easier to remember lol

_What about your own passwords?_

| Choice | Points | Effect | Consequence |
|---|---|---|---|
| Keep one password, it's easier | 0 | -1 lock | **One leak opens every door.** If any small site you use gets breached, attackers try that password on your email, bank and socials automatically. |
| Make each one unique and turn on MFA | 1 | +1 lock | **Each door has its own key.** A leak at one site now stays at that one site, and MFA stops logins even when a password gets out. |

**Why (Aina explains)**

- Red flag: One password, many accounts.
- Trick: Credential stuffing: attackers try a leaked password on every site
- Right move: A different long passphrase for every account (a password manager helps), with MFA on.
- Rule: NIST SP 800-63B-4 favours length over symbols: a long passphrase beats a short complicated one.

## Day 5 · Friday · Lock

Starts at: **phone** · cue: "Your phone buzzes: a TAC code, then a call." · speaker: **bank** (call)

SMS first: "YourBank: TAC 482913 for transfer of $850.00. Never share this TAC with anyone."

**"Fraud Team, YourBank"** · +60 3-•••• ••••

> Hello, we see a suspicious $850 transfer from your account.
>
> To cancel it, please read me the TAC we just sent. Quickly, before it goes through.

_What do you do?_

| Choice | Points | Effect | Consequence |
|---|---|---|---|
| Read out the TAC | 0 | −$850, -1 lock | **$850 gone.** The TAC did not cancel the transfer. It approved it. The caller was the one moving your money. |
| Hang up and call the number on my card | 1 | – | **Transfer blocked.** Your real bank confirms nobody called you. Because the code stayed yours, the transfer never went through. |

**Why (Aina explains)**

- Red flag: Anyone asking for your one-time code.
- Trick: Authority and urgency
- Right move: Never share an OTP or TAC. Hang up and call the number on the back of your card.
- Rule: MFA only protects you while the code stays yours. Banks never ask for it.

## Day 6 · Saturday · Report

Starts at: **door** · cue: "Someone is knocking. Your friend looks panicked." · speaker: **lina**

**Lina** · At your door, Saturday night

> Something is wrong. Money left my account an hour ago.
>
> I clicked something this week, I think. I feel so stupid.
>
> Should I just keep quiet? Maybe it sorts itself out?

_What do you tell her?_

| Choice | Points | Effect | Consequence |
|---|---|---|---|
| Stay quiet and hope it sorts itself out | 0 | −$300 | **The money is gone for good.** You lend Lina $300 to get through the month. By Monday her money has moved through several mule accounts and left the country. Nobody can freeze it now. |
| Call 997 now, tell the bank, follow USM's hacked-account steps | 1 | recovers 50% of losses | **Reported in time.** You call 997 together. NSRC alerts the banks and part of the money is frozen before it moves on. Your own bank also reverses part of what you lost this week. USM IT helps lock her student account. |

**Why (Aina explains)**

- Red flag: Feeling embarrassed and waiting.
- Trick: Shame keeps victims quiet, and that gives scammers time.
- Right move: Report fast: call 997 (NSRC), call your bank, report to USM IT.
- Rule: Fast reports let banks freeze money before it moves on. Penal Code ss.424A to 424D cover mule accounts.

**Back home**

- Malaysia: 997 (National Scam Response Centre)
- India: 1930
- Indonesia: 157
- Saudi Arabia: 330330
- Germany: Your bank first, then the police Onlinewache
- Pakistan: _to confirm_

## Score bands

- **Scam-proof** (6): You paused, checked and locked all week.
- **Almost there** (4–5): You spotted most of them. One or two got through.
- **Play again** (0–3): The scammers had a good week. Play again and beat them.
