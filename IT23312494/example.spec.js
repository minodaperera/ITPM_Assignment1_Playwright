import { test, expect } from '@playwright/test';

// Array of test cases with PASS / FAIL
const testCases = [

 // ----POSITIVE TEST CASES----

  { input: 'mata godak badaginiyi', expected: 'මට ගොඩක් බඩගිනියි' },
  { input: 'pansalata gihin aevillaa, viBhaagayata yanavaa', expected: 'පන්සලට ගිහින් ඇවිල්ලා, විභාගයට යනවා' },
  { input: 'vaesi vaessoth gaGA pireyi', expected: 'වැසි වැස්සොත් ගඟ පිරෙයි' },
  { input: 'aththammata kohomadha ?', expected: 'අත්තම්මට කොහොමද ?' },
  { input: 'puthaage uththara okkoma hari', expected: 'පුතාගෙ උත්තර ඔක්කොම හරි' },
  { input: 'kavuruth paadam karalaa nae', expected: 'කවුරුත් පාඩම් කරලා නැ' },
  { input: 'suBha raathriyak_!', expected: 'සුභ රාත්‍රියක්_!' },
  { input: 'hadhunaagaeniima sathutak6', expected: 'හදුනාගැනීම සතුටක්6' },
  { input: 'karuNaakaralaa mata paeenak dhenavadha ?', expected: 'කරුණාකරලා මට පෑනක් දෙනවද ?' },
  { input: 'oyaa hari, api ehema karamu', expected: 'ඔයා හරි, අපි එහෙම කරමු' },
  { input: 'samaavenna, vaeradhilaa gaehuvee', expected: 'සමාවෙන්න, වැරදිලා ගැහුවේ' },
  { input: 'uBA palayan', expected: 'උඹ පලයන්' },
  { input: 'mama dhaen enavaa', expected: 'මම දැන් එනවා' },
  { input: 'harineh ! mama dhaen yanavaa, gihilla kaala, koovilata yanna ooni mokadha adha perahaera gaena kathaa karanava kiyala loku saami  ammata kiyala thibbaa.oyaala kaemathi nam maath ekka yanna enna. mama oyaalata koovila vateema pennannam.', expected: 'හරිනෙහ් ! මම දැන් යනවා, ගිහිල්ල කාල, කෝවිලට යන්න ඕනි මොකද අද පෙරහැර ගැන කතා කරනව කියල ලොකු සාමි  අම්මට කියල තිබ්බා.ඔයාල කැමති නම් මාත් එක්ක යන්න එන්න. මම ඔයාලට කෝවිල වටේම පෙන්නන්නම්.' },
  { input: 'kaeema kamu', expected: 'කෑම කමු' },
  { input: 'podda podda tika tika  vayar maru velaa, apita puluvan veyi thibba thathveta ganna', expected: 'පොඩ්ඩ පොඩ්ඩ ටික ටික  වයර් මරු වෙලා, අපිට පුලුවන් වෙයි තිබ්බ තත්වෙට ගන්න' },
  { input: 'mama idamata yanavaa', expected: 'මම ඉඩමට යනවා' },
  { input: 'eyaapalliyanavaa', expected: 'එයාපල්ලියනවා' },
  { input: 'akkaa pereedhaa vaedata giyaa', expected: 'අක්කා පෙරේදා වැඩට ගියා' },
  { input: 'thaaththaa kadee yanavaa', expected: 'තාත්තා කඩේ යනවා' },
  { input: 'adha vahinna vagee', expected: 'අද වහින්න වගේ' },
  { input: 'ammaa heta pansal yanavaa', expected: 'අම්මා හෙට පන්සල් යනවා' },
  { input: 'malli dhaenuvath naee', expected: 'මල්ලි දැනුවත් නෑ' },
  { input: 'naendhaa dhoLata giyaa', expected: 'නැන්දා දොළට ගියා' },
  { input: 'api muhudhu yanavaa', expected: 'අපි මුහුදු යනවා' },
  { input: 'puluvannam mata dhenna', expected: 'පුලුවන්නම් මට දෙන්න' },
  { input: 'maamaa rata yanna hadhanne', expected: 'මාමා රට යන්න හදන්නෙ' },
  { input: 'aathaa pael rakinavaa', expected: 'ආතා පැල් රකිනවා' },
  { input: 'mama yanavaa,maaLu allanna ', expected: 'මම යනවා,මාළු අල්ලන්න' },
  { input: 'adoo, siraavata. mama dhanne naeenee ', expected: 'අඩෝ, සිරාවට. මම දන්නෙ නෑනේ' },
  { input: 'mootaraya vaeda karanne naee', expected: 'මෝටරය වැඩ කරන්නේ නෑ' },

/* ----NEGATIVE TEST CASES----
Negative test cases: Expected output is the CORRECT translation */



  { input: 'juuli 14 venidhaa mage upandhinee  ', expected: 'ජූලි 14 වෙනිදා මගෙ උපන්දිනේ' },
  { input: 'oyaalaa ape/apee gedhara dhavasaka enna', expected: 'ඔයාලා අපෙ/අපේ ගෙදර දවසක එන්න' },
  { input: 'youtube Bhaavithaya vaediyi', expected: 'යූටුබ් භාවිතය වැඩියි' },
  { input: 'wifi vaeda karanavaa aduyi', expected: 'වයිෆයි වැඩ කරනවා අඩුයි' },
  { input: 'bro mee dhavasvala mokadha venne ithin', expected: 'බ්‍රො මේ දවස්වල මොකද වෙන්නෙ ඉතින්' },
  { input: 'mage dheyiyo !!!', expected: 'මගෙ දෙයියො !!!' },
  { input: 'waiter mahaththayaa enavadha tikakata', expected: 'වේටර් මහත්තයා එනවද ටිකකට' },
  { input: 'marannaepaa,nidhahas karanna', expected: 'මරන්නඑපා,නිදහස් කරන්න' },
  { input: 'light maaru karanna kaale hari', expected: 'ලයිට් මාරු කරන්න කාලෙ හරි' },
  { input: 'matamamainnavaa', expected: 'මටමමඉන්නවා' },
  { input: 'Oyaatakavudhainne', expected: 'ඔයාටකවුදඉන්නේ' },

];

// -------TEST EXECUTION----

test.describe('SwiftTranslator Multiple Tests', () => {

  for (const { input, expected } of testCases) {
    test(`Translate "${input}" to Sinhala`, async ({ page }) => {
      //  Open the website
      await page.goto('https://swifttranslator.com');

      // Type the Singlish input
      await page.fill(
        'textarea[placeholder="Input Your Singlish Text Here."]',
        input
      );

      //  Wait for the translation to appear_output
      await page.waitForFunction(() => {
        const el = document.querySelector('div.whitespace-pre-wrap');
        return el && el.textContent.trim().length > 0;
      });

      //  Get the output
      const output = await page.textContent('div.whitespace-pre-wrap');

      //  Check if it matches expected
      expect(output).toContain(expected);
    });
  }

});

