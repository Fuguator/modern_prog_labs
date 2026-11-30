# MPLT Labs

Lab work for **MİF-0902 Modern Programming Languages Technologies** (Master's, 2026/2027).

You clone this repository once, keep your own **private** copy on GitHub, and submit by pushing to it.
No e-mail, no pull request, no upload form.

| Step | What you do | How often |
| --- | --- | --- |
| 1 | [Set up](#set-up-once-about-5-minutes): clone, create your private copy, give the instructor access | once |
| 2 | [Work](#work) on the files, locally or in the TypeScript Playground | every lab |
| 3 | [Submit](#submit): `git add`, `git commit`, `git push` | every lab | Submit no later than the 5 minutes left to the finish of lab
| 4 | [Get the next lab](#get-the-next-lab): `git pull` from this repository | every lab |

---

## Lab 1: Type systems and language safety

Covers Lecture 2. Language: TypeScript. 4 small programs; each one checks itself and prints `PASS` or `FAIL`.

<!-- playground-links:lab1 -->
| File | Task | Time | Playground |
| --- | --- | --- | --- |
| `lab1/00_warmup_predict.ts` | WARM-UP: predict, vote, run | 5 min, whole class | [open](https://www.typescriptlang.org/play/?#code/PTAEFkAUBkBVWgQwEagIygLSgAw9AOoCCASuJgKqQBcoADgE4CmAJgJYDGALgDSgBuAey5M+DAK4A7UDNlz58gBQBWUAFs2kvgHcAFoIA2TUBwOIAzuYCUAKBChYgw7VgBPOkwDKHBmzpdQSDNXAHMGQSkWADpA5ktQACISKQTQRQBhLgYDYHS1FlAAalAAUUkRBitQREkCwQ9pLl1jBOhBEPNUrhQou2A+0BIKaBLaSBISgBEASXT4ADFpkk9YGMnBUElhejjzQalQVyYuGPnBBlAmRA5dEwtjG6dzY0FJJmoBmSIqpofBNTobCMF2YACsmNw9mwAopmAVIkxspomLZ7DIAEJVaEmf6AozmPi-aQ+CzNPaIAISRpsNRMT6gdJYgIcXFApjk2qgKl7ABmyJsNlMFj2REkNMQBlAAG9NohaaAALyJGrigwJADcoAAvoKzPF1iFLgAPES1EVitQS6WgZCIBgAa0UVRlzC44gY0gS2icPI12u1uuFDIpxtNLHNquttME2id1td7s90e0fq1AYG6SInhK6Cw1VAPKk3DYr1ATRDzA4TDY-HZ+fMWU0hvOm3EBgMNkLkmLpfM+nEXEU5loDd8kkNAB9W+3nTYZAmPaBzFEuIIKHQPAx0vcneqbDqM1mcwAmPOIUAGgDaAF1QOJngULNVpKLVTfBa8G6AWO1hxf2jeiqgJebzaP+IROtee4spIX4qpaBh-q+CGAUqP4dHu8ESsudD3roiigcGg5WFY0GfgEzwwQUaG-peaBQQK9iZtmoAAMx5r8BZsAwX5MEYtLlKAgg8s+lwAlwrjVAwDCIK4H6wcy0JsOyI6NuOqHAQxMFfnyPFcOk0KSUqHBKeyl44AxAyYNZ2BXDcdzPFyUh7M8dB2hSfGuHw5gbK8DwyX236CHWWwBLobAsMYnHCM0PFYDZnZFlwJbSBSIjiYoZjIHxqljiEfA8rQcYKgAfHekj2ls2iSLOMhZJJMraYYTBRAY7SZSgfF8AkmAlQkBVOqRAYyBwFL2YoKLWk1Rite1WVdYkvWDBQABymCwNM4A5iUJAkAA8iQ1D9aAnhqRBKJDTqOppUwGUJMxOYYEu-aDpIbYGFUcjHcVZV9hEr3vSRmFcOl-iKPdR6gKeS4Qq80S2g6cYyN9VSlTDVFRAjjpAzYN13Q9bEyLpDYGRJrVMOOTQo4qZXE-phnk5TuikYxYBEPMsA7ctK0rdMK0AOIcRK9plhsrgRBcbxsCEujIBLaSnhoNUfGi6AxAQ4X2aNjnsAUnEsgCbIXKNXA3AA-IQmu3LroDYholhm-Sx4xNAEJuswUPeQYEXGGgp7mIgEWJG4HjeL4-i23szkRJypa4QwdCCM8CTq1bDnGGwezlhR3uRY7qusTEAASgi1hcpeIjIlFwzINQFFxemk5JqchhJHhBXW+ussCNp8cptZls0km6Igtb52A8gayG-ASuIxg-oPTCScwEoGMPhiPpSBzJbSjtAA) |
| `lab1/01_narrowing.ts` | NARROWING: make the compiler prove it is safe | 10 min, pairs | [open](https://www.typescriptlang.org/play/?#code/PTAEFkAUBkBVWgQwEagIygLSgAwYHICCASsQPIDqAkvgOIBcoAtogNYCmoALgBacDGAeyYAHAJYAbdgCdQI6YIBunMV1BiAzqA2IAZp1CGjRgBRoczMQDsANHMRjpGgJQAoEAnb8uAV2mcAJjsNCTEAE3YtNABmTDQAFgA6d2AU0FoyQmhQRgt-MNAfKwjpUKtI0EJ8ABFQdmVpAE9QMpUrbj4EQQBzLS4UbURGrUhCAGUx5I9iAFVoAFExxjDBUHwyeB8NA0QrZrtQRC1QQVleAwBCQ0ERGUQuU6mwYyMZ7cMxXVADrkbbwS+BwAvCDQFYfBIJN9DCCgYViuxdNZ2AUnqBYFRIIZGDwlDITg1DqBFIhpGIUFJuKttpxztw-rTOkJRJJ8awrIIAO5ae4dXnsAAeiG8LWRyVc1i4Ml0ws4b3xAG91GFGOCmMgZABuMGIJjsRgaLhkqzdbXsFiSA1G6zdUAAHzBEIk2oAvq5XEIrIbCtsnKA4eVORBECIADxqjXSOzy6QAPhMAG1XIYE2g7Erwow0zq9YwAESEYbsCR5uzmhwSfNDbYSAACgt1IikiWZedALoAujZk6AE0FQBmVaB+1ZdfrQHnwH5EGFS3ULZXHZD213XB3nJr3R5YOMANLoLDBkSJbrsNT+XzSL2GGP2+ERJHlVGgAASeNk78MPlAaOIZ787R0lsMgAORaKOep2KcE5FOyXJWG2nJ8IBfD+Oo4HUj4-A8D6MjJLoRTeGIgjtMB0j4GOJiZo66oyM4VrGraCo9p63rfnCZEaCeZ5UWEG49heAGFIkEHsNqLwSZJUnGB4obYEiArMOwrhumkO5jPuASHlwnKrBIQwyFoAKHMg2xWPw45Ab6zBDKAGqWBoGg2pUNQdJw5aSDZzT2eCkK-v+V5ufY0hqMZdIeVCehSrIea1nO0F5hy84Vnm+GEVwxHtBF1TCA4Vi8aqPi0dI9HaNaJoDixJFsf6uFONxXC8fxhiCYFPiJBFiQaE2qgmLFebOKmHbidJLyyfJYiKXqKlbmA6n7tE2kMsZo7SAonI2oklTtOEhxrWIyg8jyNGRqAJjxAEzgnLIRxEoajFnXmKCYAA7ANaKGBG+KYLGE4AMQ4DgF1tmdIgzlSoDxKAYRiN0qguFJ93OT9-2EAAQq9IMmD4Ii3LI-BHOwbgEeZGUkaAuinCwXBUGEBUnfiDpIyapXM0xAkBe0eZ-W2ADUyqJGDYRjP0IXnXYeY4ANI3SeNFOTUpM1qXukOHpAxDzNUVAAMLwEiThcKqqz5PeMitKAqHsFtVB9J0JNEeTQhrV4XAAPxpBQPC8isFQtCgxYmDgV2gK1Viu6AxBFHY5ztAp6iG2kFiaESJKhAUACOPi7BlvxQVYEjNL5UJ6rsWh5rBHKcghaWk5lfsahIJjp78hXFXeRes+V7MfF8Te-FdSqhxOzeNECfOgCProc5eXMV-BeabqpHiYCv2A1romDYV4rBnSsYKCGoKKqFdq+n2f58X5fV8X649tk+0W-8KwJiiQxNp2LojAmFdQK-XPVdlgFLcbwKJGD-ysAPHsUg1DdAPmAqwcEq6bkMEaZoSpYFqDhLob+rpQAEy4NhM6RMBygAwbVPM2tiDjBfBOUA-MRaMRMETKehhWKhR3nCAAUmMMg+Aupd0+I0EwGCf6gm4bw-hjFBFMKAS7FEzU8HVUEM2CQPQTAmEEDvcOeZRgTEMG2fMAAxQgVBsgTiuvzUSdCzqaNANogxtDDBkPHuIvhbNpEiOsXOQUwCpQFBcTwtxAjdBCJ8XIvizh+Jukfs-PMsAMBkQonqMwzg5zf39H-X0ST2ApIloWGs0sPR8Cfn1eJdVskmAAJypLsOk3+5TKLVIluAwpMTSlaWyrlawKS0k-1+p0i0+U0DOAlg2UQzZWz8TaXEjpC4cqDJMJdXpGTkqSHmXlRZIyJxJQiq04psTYCzIrOs7p1Tln1IGRspp2zVi7Kmfs0pi1KbSGprTc6Szal9IplTe4byLpbO5oDYG9zt6PO+S835dMQLPReiBGpZ0vnPNeXTJ6yBMYAr+ujdFm5pmwChvpBugd4V1N+gSgOQcJYjyBFLEFJS4n4v9o3Du5zSWMpfk6AFLT+JpC1mMbWMw9FIXYO0FY5R6BpEMLAI4O8oZewKElE2RQSjm2QD4NQnJbqcgUCaLantvaCAqLwXkOhmgoEEGqiVE5Pjx0USyKQGg7CqFALpaQrANB5nDiYaALs-CBGCGnTgAA2Ow+lvSqshGeRIbggA) |
| `lab1/02_unions_illegal_states.ts` | UNIONS: make illegal states unrepresentable | 12 min, pairs | [open](https://www.typescriptlang.org/play/?#code/PTAEFkAUBkBVWgQwEagIygLSgAwCZQBVAOQEkB5YgZQC5QBbRAawFNQBLAG05YHNFOoAM4AXRCJZDQAVwB2AJxYAHRUJayxyHqB269OgBRoC9drIA0oJYnbyhASgBQIBCwDGI6YtB5LQzuwAJpLoAKyYaABsAHTOYFQiAPbyAJ50iAyJwZyYIvI2sma8oABWiajsUgCO0iy1gZbycoWyvJaBibJsyaAAZjY8gbEgcaAA4uQAgtCgdDigioEyssHyAV1Sk8QAIqAsAG4sqaDrbGagIgAWbNCJvFKawogpUpCTVFTDYABKhNAAorRQB1QMRyPBpGodIhZClQJZQIgpKAelc2KAAIQ6RJKI7iZKxUaYYnYABC-wAYuRvv86J02AAiZCIYqJXoopQididAR9dgsTiBIQMrAksXiiWSqXixxmCTyfpuNgAKXKt0SUIA3o4dKJxJC6AyanUWIERQAfUAMpqyFq8C1WjpdB0M-pcU0MgDcOqs8juqiEAH46LJpPRkEdPfoXJ1OHD6CwYUVetJBAB3S7uhbNIo+xBuNxefMpYOgUPhyPRsCx+OJu0p9PXWTA+k+o5++Sl0TyIpR-Q6GOyOMMOvJ1OgDPqPoDU2OAC+o1gmakbkS9CU7qE0VApBEHCksk6alkanSoGN9VK5Qul3EoFvUhhiILRbccK2uyf7YJjlXJ73h4nuop6gKqyDqlCAC8oCasIYieEIhoXh6lj5oW+RvnM0QAJzYZY37yIaiTSHubIjvQyQpCKc7ekSJKgLA7wANLoFgCympI7C8M27B7kiiLApUbg9qYsjiKayzcs20oybJozkF0KLICU7h7iIKS4lYRxweJ27-Pmlz3vxGQBPKvKgEwZhLBcLKIisoCUNAACaHAiFIiRps2vT8oKiGjDoyHWZgAB8ZaJHsAAeeQZN5ApCv2-Y2naWChSo-qSIhZZhhG8i6AYODRNEaBOC4OhOuiOghc+6HFiG2XaQluhuoMlWhQRdDdrm6maWBoCQT6lqwZZKxIbU9TUQNMEWVZhpJUUXq+ulQiZeWOWgDRVagAAPNgiCBEsaIXGm4WmMtRSgG4SKSI4owAMJrhuPC5OwCYXJIbnbts4WHnupq8TeLD0F8VoAAJuZgLARbiHgQ-IHYigmMKZYdxD-AAGvApwQIQVDwBGAndWwBHA6Q7IpMRuWE-uFyJOFnC02oliHYEtiqewhyuWonDsrwLBuQJizLKspyxH+ogokwaB0L10FDTNjr0gyqEvhhaS4DhADM63emLpFMHg0vXrL00jVazUoXscPJERJEouyCYUak1Hei4YNCBDUOqbDHbQueY0SWUqCXbaiR7pdcNwk+aGvikv5HnuzKBFLoFG1Nw2BKNJpmsrNWYeruHa6Mbse9DIjez0AnlVeqD0JCe63hzUcq8Wcf-qAicGynqDG+nhrlc7Rfg5Dpfl7lAs5q01dGQe4UESOy0siwrfi4nGuG93afy9aE-2pYaW8AGWGhPhVuEVagYD3RxIMcxPhsfSfRyB4Un4Ycxx6hIRkrC1sm-zJozfD5l4ZskN8wiDjDQfyVo0w2C5K0F0c1J4ABYcAAFIXTlRzjHfOGsXQUkmKQAE2w6S2zIg7SiDJRikBPEEImBkdCXShPeRIb8USsKnnQQ6VNKhlkQFbNMEkkg3jvA-D+LBYgplkM-TowJJDCXYBGAwgd172A6nkc62pdRpl4m4QySjyjRHTvYGCPoGFXStIFBkkDEpAPkM2BkMDeLzW9HoFwO1ET7QBiiNEuVGHXR0AuBcV9sCMSoCxLW2BdEwl5l44IQguIWBOHzLxq51zulyt5eyh1jryCYKKP+JJRiTE8TFdgvQrg6U-kIsCdAdBy1NgyYOSpuAeijMgNWnVJ4LhcF9UE4IabSF0WVORPZ8agBSHzbcAB1a43gOghEOoLOQwszBsEQEoXEfDUL2QzCWRcTYv6BG0LxWpjSYTNJau01wKROCIBFNspYchMCpITBoLxtzxa6PcHkiM9M0zAwAIq1FEFJOg2iKlgQgiwSwlwPITmIoKcZxEjIc16MReyBwjhwiULcpUNMZBKECOJQMN0XBimEAKXozzrhuDyQYEEP09gsxEMYgpbL2USkcJI6RzYvm0oMGJBMaieytEsL0OgBhjGQVCnIJgh5PL4U9h4U0dBZXytkMYzRSS9y8FDqq2QcqPKyBcRcY4sFdV7mgr0SVUY5wXXEEMgwLBNWgAtX1K0t1vjvAABJWlAAAalAAkEVvAnX2FtT6XWEt3XKioJQaInTeBlJSAYC1UrILQVjfGxNyanVKokIEcNkajyJB4NEemoaDCJDyYGK0bwPg6BFIafBhDG3GMDYKtggaq01qtE2v1Og3UikDVm4gCb1GtFzWmgNVpFWlwksO0Ccax05t6Cm4eqlTT2G3d6BcfKmAGAZLAAgljLCSr6qFOJ8jFH1IzhY-2Zp1r2EsA42B80i37sPce7Mtp5pnqlZekZCiWAGFvbNHeStFoHwylhJBT6X2IOKCg9BH6aUHqPQQfu-6L2yKENekD1biovswdVbBBVsK4NQ98r9BBzbZ1AOe6VuH8M9rwM+q0LaiEkNIvbQGFCi0uE-UerWTSBSDEg4xwDeHRkgbA1aUTLT6PtMNNAFgNy7nwfk+csTEkrmqfUwyItQA) |
| `lab1/03_generics.ts` | GENERICS: keep the relationship between types | 10 min, pairs | [open](https://www.typescriptlang.org/play/?#code/PTAEFkAUBkBVWgQwEagIygLSgAwGZQBxAUQDliAlASQGEBlALlAGsBTVgB1ABcALV0ACdWAG0TcAlgHsAdgGdeErslbcA7uxk8Anh1ZzQho8dAAKNDlABbCTIA0oDogmC5ASgBQIBKwDG3AFdhUAAmBzkRCQATATQAdgA6L2Bk0EhhOQMKAK1SAHkAdSZWADdWQW1QX35fZlBEEWFEKMq5RG0DSABBOjoE0Fh+UAApRBLEOl9BJW5QCQNfKUFhfyTvAt5xOYMbTNsAc22WGSk1EVYo-YFbHiHYAE1IYkZbgWEo0ByYwUiZfTWwIQ8l1oKAmJZ3p8ZN9fv9QBQAKrQZ5MKJSUD5eABOQCeoySoOeoGUBLV6GACEhikekE4iWSVSmCZ2EgFGIABFaPBzNZbG4mHxcYh8YYyq5pDJ+jQpFYOBJzqByoIlg5BDlMJIrAIlSqSYJQAAzWysAD8WGZHgNOX8EsNLjk3C6+NMAA85ExhdoANoAXX5eMqAG8hKoglo3V6cD6ANygAC+HkW8lmUmpBgAvGY3KB0wA+O2uR3Or0WBwhKNuBLcKQIjg0miIHGmNzRjyM5kDIZXP7TXygMVyW0G5VWMnnfxBVgCoZSALcDhznR6Q1SEQiU4GQVzGQL2bcXQCZmYS3WySyAsOgA8sFzrvdA19-vgAB8oTEjX8PsHhIFBOG5Ak5wyPsfCgPmlhmhGUZgm+rAfhcsYJkmDr1DmF7cKYJY4GWFaxiYhjeLwUhiiSJH1ImsgoagmZGoWmEAEQuvRDj0do9F+nhxiEcR5SkbxoDIG23iwD0ADS6BYKAYgOkwkRsOhDgGqSW7SbMoisFqMjcP04CIPJEizN25QSL4SRWjINrnqpd5MDkzAnGoMiPrZMj2acWiBh4hg-mGoBuoBrDAaB4GgJBchev5QEgbwkloD6MFfHBxpRK2CapCJdDiSEklOC4Ho8AEHAKnwWzCFqVgqK4oAAEJ5LAAASS5woYuWCOYLGIPR2agJsm4HoYXoyAEFXlOE3DTMBPonhZZ5aK1rouW5jkONoi0OTI-p2etvqgJ53mhn+oARStMYeGlwliaABDYIgVSUeNzhaf067AfosyIL4vicNwBienwBy3FsvWoVJgXRYYpgOhN+wOIgyztA4CRI543jCh8Pl-puQx0F04DEE1cyzGojagPsEhlJKRj1bY3BMKA16Ki63CBVEBjBlFfBMENI36nGubTZZWgvVcDoLVCS32KAq3i+tm2uetu1eSGv7hgFQUxbmmbaGr4OQTB2ipUJYAZeJAAsOUiAEtRME0HyyAIHDKjS+6GiOipipUUjIAAVn42mdgIbCVFY2JqS68zcLD0KvKkGQBCIe79SHKFKWupxkkH-SGNTWl09eDjiawTMswYQdSAaAz5niHxbvuy4PqJU3mYLjiW7UpgGRp95be5voOEHTBQwccsSzte3K75ndWABViIBwHfM6OeaExpXpBxxZ1G+aTJ3bK8qsBqEhajwb0GKYaKgCcalRAZ2ZHvfD+P0-z+PxRybWFIMQiBmR1K8GkjcHOEweiGQ-jcAAKw4GYo4OGiBp5MBCOAhIAA2eMdg-48AMkA0A9FKrcEwMgRsrBoFOFpPA9AFg0EeFOshPcaAubDUqqAV8iV4IfEzNZEsZYHB4A3rQngIQmCDUYaNUAQ9JpoXmmgDqXVWz8O4HgQe40AYcNkCLDC9F9hSGgfRDg2g+CyFkW-FC3BTYMJ5jtTMRUrbMFMFYT+og5AsVIXAuQRj5HgKUdDSxrcbF2Icd-FiADzhGO8AAAR+pgIueh-BROWKSVC3MmHAxOKDdWHhhZvXaqEFsqQIlyCiS6GJ+CdT6hwYOAAXsQo4V9UKO2pOUF25dUL2K-h4ax7dWmOJYpU4huT2w7zVDIQ+x9qh+GYGfC+tSLi323i-eZCzFkC1mlUGotiZBwKnGI5RwFFJMGbDmfMPdlqM2KRcNa7lszj3OIZKQtMZbuVbIYcaQZSZ3LQgaZsiEqjiGqGYVgVy3mzEzPRGgFAeiNXoqAAA1KAOgOz9imABYhJW-CpB1EzMMOgeRSAJHEWTA02hTBaO4NmdM5KRjYtxfiiQhKkVFL9hcXJhhkKrlYIBKQiLTDotCjg7ovRDBQuAQAMS6FQUEODsywo2cfWF3K6hmnokKnBRgSUqthVinFeKEW0qJSSqVOCHDRMZR8KFGqqXauhrq+lZyohuHtYbMZ7d6KwAwKpaBBzl6cOkaEHhfoeG5KdbYl12VWoerJfmKRMi3AOC4TgzqfC1mmBdQQTJDpw2HKkmorJmjtHOP0URGQXV80GKLYGpNLrzYdLqC46eGbl7Vv8V-JxODa1uJjUdRBKCHBoAsIm8ZybYBVrbnUYJxCHCesjSOpt3ScFjuLUdEB+gwGQJ0XgghRD2K5JebtEkaYvnxh+dwP5SLAWsvOByxF9FWQci5IYWiDonREqwjhP0VYax1nKA2Js3VMBVzNXChFp6Wzxi3pyOgNAEQCrUPwLQaI-gMFSIYQYAgg0GCcJkC4Ak4JLAENoWcoA1DKmZqhQcwFioHn6LAA8v1gjlCIR8FQSlgiCiQ44ZU+wyFCByGfCI0RYgAA5KxwvRDBrYRcPqAMqDfD4+GAj1CiB8G4-0DBF3KL4eYpoPBAA) |
| `lab1/04_minilang_typechecker.ts` | MINILANG: write the type checker | 15 min, pairs | [open](https://www.typescriptlang.org/play/?#code/PTAEFkAUBkBVWgQwEagIygLSgAwBYIBJAOUOgEFiBxALlAHcAnASwBcBTUVgC09YE8ADpwDGvEQGt2jULLnyFiuQAo0AVlABbZgDsANKEGJmjAM4BKAFAgE7EawCujTgCYDpgDbMAJu1PoATkwXFwA6UEIdLl5QDztHZ1AATQB5AFUGaT4YgWFQMTspRnDiAHt6UH5ShwYWDlA2UOswFJ0+IV0Ac1BGBzjQAF5QUrbZEURTTgao-PEJZXNQJptYbmdOXrj-RETvEc5lWExI1gMjgDUds8wqVnNwpOratk4jgGVWRmvyb29QRB0fyOhAAZstgM1QFQUuRoKA6Dgeuw-g5AdIvG1-JQACKgdgAN2k-Fiuk4uminGgpU6-lYKFApkQ-H8kHIbzeTUhmG52HIyFMn0Q9gZ-B0dIAHnQAXjxYJnKZTMwRg1-OxxULWB5ifthiCKZN8hM-FgeaazWbLLlOABRWUyAaWWQAH1AAG9QBJdN46AAiXSsH0AblA+MQHgc7DoOgcmmQ0lAAF8lMmUzY1I7QC73Z7Ab6BYwgyGwxG6PmuomU5WFDYfQBCH0ZrMer2+0MF4M6RCaSMMz7lpNVwegGzixtu5u50A+xC-QtxEGsOi2uXBlidbiL0DLmQDwc2dgYADUeJcY+zLannQDwfnm+3q+Y67vdorQ+HYAPoAAfCezxPvVOzAgoWIgjAB94UjoS52sG7AeJM0FyomwayDYQH5JBeIYHBBrsKelpCK8hGDIBYo+pmU5ljonTkS6PrIKUpQeEGBF5NaOj4iR7oANptswKBxKWfbUQAunQsDES6qK+CCpJ-AmKHyDYVBdpoiBRl2xqYD+VqmJYlgiB4Ez+AAwnM1qMIwpQyGqHCAv4FlWTIrq7m+yY1jopQ9H0nCIIIgheH45FDFaeKWdZ+kgqi9hKlEarCPYEnCMoGoOGG4mEQY9AAhwAFJewWW8M4QksNR5h0PipQ+G6GboSl9hpR4oC1gMQzZWKyKLDwVkVG0FRmYUjnWco9BFZwx4+nQ8XxMiU6gMe7W5fNU4GJ0pSsHNx6pWG5iBpYCb6TYpqgKs7R5AUkjSHQsyFMoBV4hxiz-Dopj0NI-hTipmhqZm2CcHQAD85HmiD5qWFFOgxcqF3zD224GOwHFLo9GV5K6GavWwYigHdoQ5t4izo-I4wGn6ZHXW5lOoWAwJitdX0-U62BRHQ-oZvIzgJFEZPXvpxNGlObaTeOVNuSsmCXIw13ivCJ3TFCqmILIAw-gr31K0zoAy+J7NyKBL0bRtQyI-i3HsKEnbdiJe2KHVRutaA0nsLJbQE9EPWgH1oADZIQ2MMoPqogx0lFiwAmcORx7m5b7C7brsic04USsDbcgHbrJMR1ewui1T4u3BT-rftMG10AxTHxzKCWsPlygw7jt4I49Bg8z6Le3rq34+nHijTYlhF13MuNrhuTf4uYLf+m3U4jxtpR6l+3epxz7Bc1O5fMXtusrGyADS6BYCdmAfFLshK1R3ReBwjBhqA3ATFwxEX5ySk03voAuIfRw-ABJfLUXrMxSKAvstEBJUujbzAFTAE2oeDxlArGXQiBWCxToN1cont2D9XMuFf2PpQgEO7nzOQO83j7wAMxf2OCCCmcD8hgTYLFLQDgBSgDjGwxiHgDAMR4Gwm+kNeD+E0Cwja99CQUlAG8cg4BrSQNFqFWABgAR-DoaNJinB4rykVMqe+tJiKwCaLIA66cjo8hOn4DacpqQ300P4ZQexPbrTxN4NgixQbuI8Z4rxmADIjFYUXIYyhQzhh7NGWM0hypbhfCrHG55JytwMMEiMiY4761YfmEiQTiw9gvpE7cgwfzKDiQBH0+Zp5JM4AmVJfiNqcUCTHcBZVEL2kKcU1sOxp4xxSXtNJG0Zx-ECbeZpBhZ7NLydE1p-5fT9Ono3Hoj4NzdN8QbUAV5MlDKiXKEZCznxynGUhGJRSpmXgDAYOZs8lm9IaCCPUgT9bgTtAYOBUFNlfDxPBMZzSCmxOOX6YCBh7lPN4Pod5CFQVLOWawzoitkZ1PHJKUipzPaaTzMJGiSjOg9lbshfSVyrGdBsaYOg3EL4GHhidSSU5pBOR9CJbiIkSLcQzNxAA5GgRYMtjxqBZUo34QSA7im7gYf0yg1DmAnoi2lehmUspcIsLpE16w8v+Hy-EAcY5Ct7Hg+s4qW4XylTK8h8rNLLW5by7w-KfQaolSKsVEqfTUusga2QrK8CLEQJi4uaAAAcyqryWo9ewTVIqfW6vXpw51oBWViuuf8T1P4fWYS6ThTgOBlVARBMof1arpyYuDWKVQ3qw05utcKgtOAw0OtwZG1lAA2RYxJjxoGVf0y1-B82sFUJWx1BYRLSpdSygA7IsdCgavXeswtObwfQAygojtoTyBZ003KzZ2nNgaO2FrDfmAOM4Z2ap3T6BdTrK36r7TKotsaZbPIPimj+y7M05sFTagt7Ky2drlfantNaWUBEWMoTloAY0-kDX6ztran2brtYk3debK0bwNdbSK1kcZXJJdURgIh7qaKyjlZEDL56GCsgSrsFgaqyDiBtNam4L6p0o44+oQwfQsVkJ8YkRM9Y1K4CReuOHVmKx7nIajJF7ZDCdi7WaAMpyeW8v0fgq9yJoNTkmcYrBsZ3UJrrOqZIDYAiw4Rn2Eg-aE1WU4pj36OzrU4ExlQkc8ShG7AqMdE1zCFgOvIO97phNMZMgAJTZAACULJ5Rjc1ZAB2WifLoGnlrdzcxmdz9CVmlAkCRbzDtFrIlTmk9RoQPDUmUMoFLoApM+lZOyWQimpwADFyBkEq4sY8pgMNYdi3IGJlXlrCePCF8aONiulaq+RWQfclp2cywTOOJiwDHTeLAXz1pYAmQCzjF2zBTDcH+KI0o3ZY1wMSOtxxXBmDdjcd487YMbBvAwFuJJyDrLhB9PlTAMNQCyTMKwcIrQtT-BEFhwQS1NF+G0S9f4iQCTFmQciUI5FlCeB8K4OVkJ5AAHU6hTAh+GKHd1hkMkfGpOgPE+Lh0aZ0MSnsYxxhkC6EBLoN7sGlFUpYyO5BpANIqToP0hjugRWgHABgGlTnIF4aega6AuERAmcI1o7v1HxYS9ABg3CgDwAYQdBgAjggUAARQjAKVBlQMN4llyhtoyJ-AyZ7XfZRGJugghQ8i3bXKligBR9wYkIWAaQjeJ-UAxAsGyfNqAH+sg2lUoAI5zmdrsxgD4nxfIHPbmQWFBjG0-lr+Q1WTCsJR75wgsBrQSM2L5bY9DvqIw2soOU7BtCTG2AxcRdCMT3X1oZFhTC4z5foBPFnrHgUqpUTETO4Q3jcGqB4P4B8HY+jQMN9hQp-u5Sk48GoOxsicCMtRNKnrfAc7aMUb3lDQDYj8I+KI4e9coJGOEfKbwRAsABw0VgkwPB6noOPv4nRmDiNjSISdiByI71EQJErRe8tVywXQwkqdZBdABQGc-hCNnAAAreIcsRoV3e+Dad-PoP4YvI+UEWIRiVLLwKQSCL3IAA) |
<!-- /playground-links:lab1 -->

Files 00 to 04 are the lab

### Rules for every file

- **Predict before you run.** Say your guess to your partner, then run.
- **Forbidden:** `any`, `as`, the `!` operator, `@ts-ignore`, and new `@ts-expect-error` lines. They switch the type checker off.
- **Do not edit** the parts marked "do not edit" (the tests).
- A file is **done** when it has no type error (no red underline) and every log line says `PASS`.

### What to do in each file

**00 Warm-up: predict, vote, run.** Three short cases. For each one decide: rejected by the compiler, crashes at run time, or runs fine. Then run it and answer the three questions at the bottom. Nothing to submit.

**01 Narrowing.** Four functions receive a value that may be missing (`undefined`, `null`) or may have two types (`number | string`).
- Tasks 1 to 3: remove the type errors with `if`, `typeof`, `=== null`, `=== undefined`.
- Task 4: the function has no type error and is still wrong. Find out why and fix it.
- Done when: 0 type errors, 9 `PASS`.

**02 Unions: make illegal states unrepresentable.** A model-training job is queued, running, done or failed.
- Task 1: replace the "bag of optional fields" with a discriminated union, one object type per state.
- Task 2: write `describe(job)` with one `case` per state.
- Task 3: add a fifth state `cancelled`, watch where the compiler complains, handle it, and un-comment the last check.
- Done when: 0 type errors, 5 `PASS` (4 before Task 3).

**03 Generics.** The JavaScript is already correct and every check passes from the start. The types are missing.
- Tasks 1 to 4: make `last`, `pair`, `longest` and `pluck` generic, so that the compile-time tests stop being red.
- Done when: 0 type errors, 5 `PASS`.

**04 MiniLang: write the type checker.** One typing rule is one `case` in `check()`. Three rules are given.
- Tasks 1 to 3: write T-Str, T-Add and T-If.
- Stretch (at home): an evaluator, and a new rule for `==`.
- Done when: 0 type errors, 9 `PASS`. Keep this file: the next lab builds on it.
---

## Lab 3: Semantics and interpreters

Lecture 6. TypeScript or Python, your choice: same steps, same tests. Solve one file, not both. It checks itself and prints one line per step.

<!-- playground-links:lab3 -->
| File | Task | Time | Playground |
| --- | --- | --- | --- |
| `lab3/01_minilang_interpreter.ts` | INTERPRETER: write evaluate() and run() | [open](https://www.typescriptlang.org/play/?#code/PTAEFkAUBkBVWgQwEagMygLSgAwEZQBJAOVgFEAlSCs8igLlAHcAnASwBcBTULgN0QAbAK6JuACgCUoRADsAJqBbDZU0Oo3i0AVlABbNrMkBYAFAgzIUAE0A9sNABzLh1AcAFjySoATKAAOiCwAzlwsADS8AB7cClyKTJzuoIIuoOLQXADGHMIsPABskpFyih48HACe-jxZnlkA1mHMSaCwmJmuGdm5+aAALJIAdKAAQrYezLYsDUOWYHZ5oABWtsiM5aChWbYKoLY1LGJsu-uybp5biHoV+VwjddkNanLBTGHBoABETO5ibtUuJEAGbTXh8MKVJQqL5zcxgfhCUQSaSvd4hb6-f4CERA0CglgXNifZSyWFtTznUlqAC8ASCoUij0akURIjE93m81AFBUoE4jEggkQlUcLHsCkY-nywU+vNkI2gtiyQkYsn8ejcXGCXTB6s1pJSKDQw25sEu3B1n3+m2QEw4tk10sMrl2PEEhh4hy23H8I0WMj68jdzEpF3diB1KU9-OCjAAIgB5YhkLnwjQAZV9oAICE4YSEwUiAnYKFSRcDSRuHDYWSZjsC7GCu0YZEwhFkHEibazEVAbYAakFu5gAILyeQjjPCZAj8DCQQjgDiHDhVg0G40o+Y4tkjjciH3-0NNZusdAsgmMlAAGF6g0yCxxSxGJxz1nhI10pfoakZP5-A9bVhhkYIO1cUpQPGWxBG5TdNyCHhHDYCFzkgjxxSYUAP0aEZiH4ZpUlcTZ3FsKNhT3URnFAeRsjYWj0i+PAvlAABqHNzyY5j+XOAApRABAzLJ2H8Ls4PgjQ32JbDci-QwIEMNgkD3U103ULMuH8UA-H5YFW3bYFYGUHhILbQhgQAMULe5+yiRAckEKEQ2QI5ZDqc82WReIAG5w32cpCR1EVPnkzYODuUAVAdT9PHkNcwHU7MMBSFx9M6EZzR4RSayENgAC9mlJELzk2exuEJMhIltWx5CheTEHxGVkh2fwoQAb1AIYuq4WQ+EiABtWRri4ABdRg+FAABfeKJI3Mh+Q4UJBGBfRhCjS9XDqORnBmxLNIGdRqWCFgskkKUGTxcpzmZBoqrDTyORGMh7OSILqL+ELFv2JhzjCZ9QCyYVZRKPYGuBRA2BEfJxNmnUDk+TZ-DYGoPVkLhGAe7gLwIwKOCCL6CWvfJlh6eIAnFMVrni7leXLRhgwvK94jfORKg8Qx92QLhBFsLDNhIDNYAoABVG9YETChQAALWTebUZs+NbEZ1w1pM2RKhKCsAEJ9kJAABRbMDYRxL3yOFuRpS2retm3bbt+2Hcdp3nbt7lBeF+MyFIaXZYtl3-YDwOg4dsxuUwcOI8j0AlyOPQ9CCdIyFGYgLJA7xtMiQC1pS1xI7zzBxK4KJpQ3OkviIljCE972vhpFii5Lr5DHr4uWBhiSAB9vjYYEW8bq6+8JL5udCQf2-grudj0RseG88Sp5n0A6WCYRNX674AD4WJXzURtAOe1K2VfNzpcrNQ68QvlYliu6+TAvmkM+pv38Sn40OlnXjlh2u+AAqFjP5BChJNF+h9AHfyXkQb2XdBYUBIEuUAXcq5e3gLfS+0RG6SBYgfCw6ZIDI25p6RgWx7AnQqEXXOmAHRNFkPlLg4cN5tFsDQ-qe9w6NlCAw2yJdw43S4bAQE49ZrCJEaIsREkAA64dMb0MwIwocuJ4LiAdPIEUJhTBh3zhHUAo5BYbEuOnPwZBW4AhqJnEQnwiJYC0eHMwVQajcMJDSMw6gu4dQaIYeQjAm6di+L5HEwh0YXlXlzQkk0XGINAO4zx3idQsD8aAAJQS4kcymhEtxoAPGSm+CWBJQ0biMBSXuNJphXFRMyTE74iAJwJNSMCDgrZW6+XYI4dwDTHElLKdE7JXwV7IFqVwepjTpTNONm04ZYT0nlKyV474egFwDKGY40ZrT2nGJLuE0pkTumzK+I4Dgiy1lNKUGMo5Gypk7O8T3BJOxsnrJYL5K6EzfIjyCfczp2yKk9Irr5fJyTwoc38UiN5xy7S1QmVNA+mibEICLs0DIKAM4BAsd8OuMg9ibCaJUJg0x5CWJcJEQw0gbG2NMPYngsBmE9UgZcn07A9yPIoYUgFDKAhkTVCE5ok0oWmFuVGEW0AyAZkYP1IpjhIgUC4I4dZI1WGQP6hE-qPxghfEiBoYAEjgisWAJUEa4RFU+IOWq0AwB+o4EwAAThGtq3V+qtlKvoj1I1Jr+qjkwFLRAmA8oAH0RoSKYL-HVeqDVxNVeqr4-UAB6XwRr-yDXa9QSrr7GvUBqm1wb7V3zDRuYAmB40Gv-imk1EjA22oNVvItwAN75szXXStNIa2Jq+JfStEjxCNtAEqrBrbJA1pGgfPlrgADSAB1SBaMsIZhcOIB1vdIhfAHvO15Yby4uBXc3EakgeXAhUDkE4JUqW0IKuIY6WRmX0scGdJhLC95tQiYO-Ywh2mUpvfK-tESrH+DIpAnAB91C-EhjwcQX7PgAB4tgnSGKkPcHhpB3q2eoB9rg6Txw4HUUcHAT0nUzmRLdET1A93SKuGZoAtaW0xCq6QZUhj+DWu4ZReGENss+KxU+QxuAxCgz1fZ7g-0fOo7R4I9HaXD1sHOrUMRvFhpA1NRjh0XB5HOGVA+myzA7rcjWU4qH0OYdPeejmOG4zBL0KEq9L7qXwfUITcQD7+ozMiPkPeYmeTC0FRmOD+GlD3CBhwDstEoiQJA75KwOpawNEqIwbTyR-ggc8w+zUdIzZwqyFh06fGCMrXEAl8jsgFyCGkLcmsuWuDpYBrsKMDRIEkatt3WivjQAADIGugFHUMD6WWzWbtAAAfn0J10AjAZmlfyL0c4tLboSfaXoTrhnIURM2eoDCvNsZYUfM+cQAADZA1SAZ-CODkZoAByAAJG1U9-UQMjUmodmQrhTsgcmhtxjqn0wkuwJAC6hIEW+BISITTshzHZyIsSklZhAaRk+B9kIzRLPkxQhyfkP6+POgEFjahPUjPmdkKwvjg7lA5GmMow9mPD2sLg0SYI7HieQPR7IYIvkXvqBqFwZ4ZnD3lJG4pinVOaHBH6uzSnbB+0fLRjEKQjAscc4UywEq7hiQ84x-zuXgvWKsWF4zjBPRxAzP0ypCX7PYeIfK8RGnyuhii8w3JySmXiOeNI+RmZ6j4JLawhO-sT5CcbYbqTRQp2ZkgP+Kd1cD2nvDelyVPjmyXvqb3acDhXBUu68vRC2HD6tJ0jd1D0ILAic0LoalyQVuH08A-hde5wGrd+m9zkS+XAxMPz45zmXvAVOh3TA3Jx3wK5EGrvAWug9u5kgwYSW+1zh-fAHuP4eghR7j8ng2RCoCY--fpND8v-hBSfave82HhHgM0a4CzqQQxqvkdXQcjzTG-QW6kKVh9fzAtDGr5hpudWL-sYoaVqvxctf96t0bunVwJJQLMvVuCvL-J-H-GvHxBvTzJvMbL5XZCuSIP5YsYFSIMFCLVfUIdfaQblebCJPfP0ZnVnE-O3MjMua5aQeA7ArgG8BffIcAiJa-ChW-e9Y3MrPYUvNfMA-wSvSAmoaAgeIvDgq6eabgnA3g-g5-WvGfLgWArZGgkTa5esBQO6HqfRHqSqXgOQ86Hg6UCvObUwF7KwBeRfZeY+deL4LeI+XeJfXdFfePeg6eRCYDTfaHFgbfExVPDgupZDWg6cPQJgrZIgg-I-YYEjCgzeB+LzUbFKepZHc3Vgq3JQxA7xfZMNPwhzU5PQ0IQIww-A4wtvELY+U+MIc+Ria+SJLNR+co5+A+ZffdAI1eNw0ALPMILwkuWHKxPwkA6HWAco4I-9OXP8ffEg4-U-MuKojuLuYgw-UgyY74e+S-DcB9A4R-G-CIzxO-DglpNpPo0IAYlgIIvg0rXoukdYmrK+FiXrETapeQTIwZLsE5VZZ+RgETPpR4+pbI14wo9QBbWIrnPw1vDRdMJ+D+dgL+H+L4f+OHKE+otTBwpo+PI4k49w7PTowkbotIc42gyASEoBIY0MQDdIOY8Isgrgs-f+FYjQFgsXf-eI-wkTeZQQL454vY9pePfEtgKEgoyPCJGg4EswEwsAcBKEOkEgVBbCIWeBSJZBaBb4dBDvb4LBewjTZEi6bk3kjfNorfFPdgwAtwDY5IvjN4TgdyZRCk+QGkxDSMHgQ1L4YhQE5vZQ3xNA3ERgYgTlHPVcDjDgPAu-O074UNJ01InXYM8KMNJJDYD-TjYID0LIBPPASITAPAAMuLIM1-J1R050hA8Mr4XJFA4aGMv0ow1YzMy+d4zgqMEvWg3A3yb-QQl-LBLdXMlvD5dQWicGBcdpF3Fbd3dbDbFQZ-MmIPK0gPO7NqYPMiR7K3KPYosAN7GSY4LILYLgeOTsWsIzUAQAZOBQBAAiol4AGzaE0HTgIEgkMV-G1EB0+HaE6BBxsTsUBDaGfMoPq1vjFRvm+DtBgj8SfIcTIF6hpU7RLDYDLH+QvTGhfIcS7hUC7M9EUG5XVTAB3LVGGlAEACTCUxLgMHIGT4O8J4NbMEChHqPFAcsENqaPJE04CHMIDgfCCEHPKINUHGK9NGRiqJCJPst3IinPL4H8FUUIfEaYbxNiUAXiDMZMIYMVHuSocQKIQvEExE9U04G6cQEFaUVkXqVsXqMzZ82HM0tDZIdSq0m0gGTMl0HMqwdocCTzeTOIh0wMoS3pSMxgayzAXsOytslyi9P8pjQS+03JKs9yocNuJjAAqMfwnqPgfqe4P5d9cK3SIjJecjOCwZBCx+dwTCfsgixoXizbFQO0OCxJIIMC5AP8E7NqOK4aa7UPLymgjgUrAE205y+4nMjqdy8ceQdsTsdFRQdoLqjy8KLyh9QQSBNS7zJ4rSvgBkiK1wTvCaoYDk6a2apK8QMaq4yyxrZrJxM-Sy6g8PQfA5UrDLdIDas-T87apQFKsuT8g6hyz8k6i4bKt3XKh8D3HPDbQ7ViG7NGeIYqVwdiF0XWOlVJdiMVSIRwK8U7QQEBdiU7FgWcpqjM5yz4+gFG+0lk9qk1MAdoacVASCdoecWCRK0a8a+8EyrI3gXSp6h9Baim+4Za6mmap6vfMaqIh0xBLuQkDm-a565bV6+8fKr607e4f3X6w-Mil0QlTsSG6GtqWGyIBGpG+qw6xyzzZq8y5yjI4K3GzAFcEa3w8mp4Smqa5m1aum42xoEypm6K1atm+3N8g5Lm663m3xTKl6rgLCN64Ww7DeCW-6niVwRhaWpweW2G0ARhZWuqxKmgr4H81k5G-yiy3uXWtoAyRgO0SYFyOQR4CsEMKePQU4clQ2w01cukRa25Scc21mzLVcjmhOmI7ir228IWj6zbQjKuzgJo+ZKMLmUABOuWycrIFW0m0QggCuhm9jSkFa2m0QvwSek2+4V5WeryvfDgAgKIjgHwD2gWlun29ujbQjHOtyTwT4eQHuYEMITQ84aSIPPASaVkOQ88IPHwUe+CBqvAJO8s5yiuNOu81KHibu3KAqQkeSHcjAmqOqc4CB0AALCXPAUuyKie3bJeoYJJVe2Ow6xazAyIDqLqJ-XqAaaqm4KCje2Tb+jQLsxAHs9GrBuI2ilgeinGdSuc4Uhc6xGFeMSofJWsNcjcmsLIbc+aQ8ngQAZcJElTyeg8hCgHytF-yeAFFAlx1vTIkxVIkE6uA5BfJxFkKg7IgIaB7bAYJbtoQSoeScKyVnyBxAKJo6QOp+pQLwKk8oKlGeBYK4hgQELIVU0wAyA0KzwsKklcKIcZJPxKsSKFBPheKokQFdHxErAfxMYmjlA-xEAAIgJggOHMoDx9xnMGoMGeIFJaFlJHBDtPgcUWA8URhhZQgd0xr5IcJKsbhZRDxtQ4RGji7DxxA+BGA3G9KHFYcGrARnM7Gz9csTMwgbijqWINgRmVoxnbqWVHBpmfKOZZnvzjHE72HQSrBuHeHVy8Z9wbpKcKQuAoQmh9p+JBJhJkYOBynvoqQFxtRGJuJ2Jky1qcBC9H1XQVpwBFJSmOnqK0IwJOwem+ngU2LVHd8bd5nJGOaJnQkm6sq97J1ZJngvcoDuBFBQ6obJyjmenJAQFTsJKpKZLgQ5KZr362y+AQTOmQXoJBBwXQB+nM6tmtGxtCDYWahRnHbNmYIOXkXPa0XwnNsRzFBB6w78XumqXQASXJLiBpLlnZLCXqWaDaWdnuRwAggGhrQfR9pKh7BQA-gIRlYdxOBYhQBKgXARhJVAJ7IeAcYoQVFbBxACHpBEhJh8ghAytaIgWVKD1gwT1fQk82KcZOKtlm7VtD7xYkw5WztfRR6RTQBEw0ZwQkRjhThUmspPgC67SMocUtaXnF9kJUJHlLgZQII+hDW8hKdlLY9foAkOR1KJlpq+nbGr03GI31BDKLSxbPEzKAqZm3K-Ger2kGoPRyofWZEEYlZOAlpgRVa4j7gkknL7SQycb+whqwqP7DqXXL4NItI8B9JewFCf7AqghsarBBwghGAeZmE-IH9hAtJ5JUwx7DS7HmbYrzdhoEr4I99FnIpPGMr+bXcW6mmCrZAiq9gnHyqeBKqSGuBarVr1XKGWr7S2qR2t2urXxeqgbZaQb1HwblmRhRx1Z2ZilXl9FhWwnrb3Wl2ud92vhD2cx9Iuqz2NAh3ekZwrLR38bGBIxwI3WupiVQIhP6P6HGOapXXmPsxj2t38aOP0O5kFksO2xiaGPm8mOWP5P1OFkGSuOdbN22wVxNCvMV5BBXBpIGpNG5ASrcRNPA2ZOdP9IVwlOi3u5U7jODIjJlHR3zIrJdD032Q0dLgu7-t1Dfo7IHInI02T66hHO3BpOD3swfB9JzJfOeB-PLJrJ3OuO-7vPOhcPgGPRQGinorIHaoimwYmoytWp9gVporEvtOko0o10GTqHaHEvGHmHGLWH+SijdmwAWP+gMoLQsrD8fQ2mKwtH3JPXkh53HneBp4qhma2BdwbhOx3iQFCZYHKLhKKp-WG2zHE9Qa9cWXgVu22yWv9p+hGBDQJC8QbpWQm3uAFDk2lyjI6ouhmZXBgQ7hHI5H84wdRDv5CB-DDsrE2nIEfAcAimrEH8y5xxEAWJ5JCNofGE8AAAOcMc4B-V5OZQwaYL4Q7AdcrAVqDWwRwS+cKQ-YhMNITXmYDC6ZRMH-0xSkHunCnnmanhdQEenyIWiYIW5rmcQWkRhNS+PVnyocH4oWJwvRjPlbnqny+aM74QX7UEXhPcX4LryZn6HaX2XvByaBXsnrn1ISn3nhQv2YOW3u3+3m2bkAWIWUWcWSWGWFMBMRMUAYgRMeAMgeMQgeAUYMgaARMMdWAAACUIAzAQBIDIDG+1HIStBojogYl+GpQah1H2mkmDDRhmgd8L6L8Dg4cZ6YDUGdE7D1dp54Hm-xDy1XydTPuvIO+iGuEAiA3EAIHYh3sjvQFUnJWwlIiYGIBqlrNh3DLFT4ySW60YBUAaEvB+j4z+Vn6A4X95lkD4z8NX4zGH9H9okb1OR3737H9x12HkGP95n35Ky4spEv5H9P4iVeXv+v740wJf8f+MO3WBf2H8AzEqBMwwRtclSMVFenUYGVPWFpR3Fd2U5fBMO3la+Gu2DI8d7uate+EgK+BY1UBDlf+BgKM5x0t4pWTrpZ2wFc4vg3WFiOxCGwEFBu9bFfMSGv7yU5+sgdfj9CvQBZpIu-K-mPyu7DMeWK0ALFcTWAkwcgLEJrHAz5a5ZBAY1cQV8BmSo9zgUQJSqYHpZbBh+4gWQIwC4EP9aIYA5Zldz3wKhFiPlGIjQVJaKtyWclBUEkityGCrSN1GZvdS5y9gOYGg9BpCz4x2DjBuSJwc3hcF7g3BfyWwZliMF25NqvcK6gqCrp8s0qXjNGIoHEEKgroMQ4DvEMiFP5n6URWIRlTgKHUNs4gQjKdjL5uCq6RLXHvG2KFJDKQZQgnkUPUEKhXkRLSQBtk8EhD7BVxbvOIIYFj83BNg9IZgRSHwV4hTuDQDQXyFWJTs-g6ngqCCEgI6QdQpntYMhYgJ5ICw8vgqEwJNCWhXLb8FxnqSDD0qaQxIUtVOQHC4h8QEYfZS5z5C1hbgvwmUNOwHB-+gAplqEIUAPCzs9Qk4asi2GN48hoGefovzx48D5WZLZVhSw0FEsN42w2gSoJ-4tNggbTRMMCHUpPhmBrAowEnl4GHU-oPEIKG5DrwrQYmvWP6EMARHQ8tByzVEZ4WUFWBiAw0a0EpifRTwgkmwQpmCE2Dg5ZQDXPyH9GmA1NQgErKEF8C+4LQWIkEZAM6wtDahFoR3FfELy17iA9I6QaQDSHkSQssRsOcKO1FyFxFzBSrC9CqxREc8tkICFUEZXSB-QzKe+XEYYHxGJlnMB9Z8L4POBfAnRIlb4GJVJHkjnApWG0U+DxF4wCRzmJpi6O+BNNRK7Eb0dqERG+jdRZA3ipGP0AxikRKIq0QNxeyD8Y49gdPOGPICQAcwX5ZjvmO0hFjBYZAAsWgDLElj+gflQfhQGWzOItkGSMUDmMYDZjn2vkPTGd0cBAoPSF3RRHE3ibDjN2MifXqEALwSpI+iYaQKWxeYC57OgSC5E4HFDPt2xq4-wF2JOhJ4ux6LDYMZGfgjiRxVgMcVL1PRy8KA043ekwE+BNNlxrYtcdHA3Fbiz0PY5pCoAhaDijxR4qwEdBOiziUI845XIuMsZdIVxbYp8TmJfE7izGVkSGEZnUZIVvxwiX8SoALz4gIYM+EGGUEuA+ieAQUJhpYjYBNBucPvcNk03Njph5ohMTYDIi1BWhFQiKPwDdDJhpVCQe5exnA1w7PE2m3EosgUh7FGErAmwREWeD+SfBF+5lJ8FCCSTFRs+O2ZzOSjra8oOCl4xMO2yAqcTmKOYHACUGcCMBYe-EoJF8GR4sRCinPKMOQEFjCoeQvMOVHSAVRbIrALnaMFOywklVSwcHCsKVQ8DVhaw9YFwk2F2BPRXuZMC+vkBi4oElYLEsBucH+67BVwESDqA+J1LFiKxhYgxtuO+D9AfAUZYFIwBylTQE05SFKd4nLEFjmImU18V8AkRfA5ctUvKf2LqlsAzJxU5KRuLKkljKpEGaqVEEamBJGAeAOHo-SSngTHxaUiqQzyylfAAs7EbQP1KCR4BdAI0rZO1IgkTSMpPU7xA-nYi1StYDU90gNO+DI8tYrU0aaVLzHpTup3Yr4Dj2wAYBsAuUw6UEgwArT1Aa08aeVM2k3Tu+2kUAL-HQALTGAAAdiKnnSOpl0yaVVO8QY8cwWPIGW4APFvSSpEMjaddOml+AAZGARhMDIRngxn6yMj6alK+nozqpUId5gzz3GIzlGhMsacTK6lTTqpO076VTPCg0zK0YAa5ogCEgiRXAOKBcIoERHCjkezEcGetJJmMzvEtUtALVP+mliDGrMpGSmisBcyeZdzKYALKuBQgCgYsz6QzOhnfAH8mPSmeE33HszdZ9Mq6ZLO+AEBsA4gPwJj27Q+hTZ1MngI-V8biUBI3M25qJA1mCBBZIoXAG3g9ksc0uSVGdn5HC5NFIIRceyBwEchnAeA8XdwHCHel0zOp6Up6VtM84yBqImPHHskPx7P1apBgU2AdJAneJTJYM1aenMhnyzs5TcFaLDLQBw9C56FAniXKJ4sBy5avTAV3LOk1yLpG0rOTdMIwOyOIyQggB3LgGyyAZWctXgQHdkoSwAtE5+snONaRhGYV5bCeeHYrNA+AxIfMPIAtkZyCxI86aYRgICMI-AyQ2qYgFnl-SCeOABGcNLam1zh51sxuRxGvnlCp5xcmeSxDnkmzGgZst2UWg9mSSpInwA+cECPkny65586qZfPKF+ACeVYhWS7LZlgLvxKsr2WrN9n8z-ZWs7SPAo-kGyv5sM7Hr-J0JCVapboHuflI4hLzZoVgSGIICoSAhq6yAJ9LyNe5ghgwLzDaFJMsYRJnJrXHOAPU8TFRrw-3bUM1AOBOQiRifH5s0HmjSRd0fwPcPEFTkozxZJY9BQ3KsTilQAugeSFCCAXPTBpr80hV9IMU3SjFkCUxecHJlwMEZS06uWnKHm2LP5ViQQRxHkh9TLFTC8BchJCx-BgwN4iQXSCGk2L9FPitIH4oIDyRfFkCWqcEFlkBKxKe0hhU1OCCnSipHszYBOhlGSKFAqSRIHTliXpS7F00lJXSACxzyimgSiudpFfnITN2mwbKGBVK7NBQgQEngImGFh0A4GVSysfEtcCJK4e8kdagksgSzT-Fig6QOxGaVq8fAi8yIMJItD7YeA8UzUJkByAyNQAOsweajO8XkKZlrgSrHSD8DyQGgSyzJMAoaCgKClw4qwM0zWiuAhFqQRAJVjKg8jFuREUZYDPIVWIrlf06ZaCqqxiUkl5wO5WJQuWZIoVAMoaUUzuUIyfAr0t+V4riUgq0gxi6Bla0eXPKVpoi4btmDu5mMDiT3e8C9wzbcAnoK3KENFXW67BNuso-sC9AwmQxDlH0BaLmx+gAw8KOiomafIGDjLc5tZWHvDzSCI9QAtU5HhktvpNy85cM8oUXNoV9yy5XwMNKSErmqIB5ni05TWPFXQ9oloM5JTKvQp0h5VqiRVUlUoUFyww6qngJ3K1U6qPxhPU2Aat0V6z0ptY3FRMsgQoqIVsy+pdCqaX3Lmluq7SOsqBX+qG5yCitLBMwlGYvgiYoDuK14D5NXABQVqZuCsANR48vAD6j6HhjghIQFHRwHGs-ljy++BASeXD2nmlzpg5c0kHBJnzeJ3RL4JKsnJeYX1gQV9eJC8vghWBCFigOiQ6B0nNIuAIg7FuimxQihq15y2tZj1-mNr-5za7uTEQpkOYVA7a1NV2tfArRe159S+lMxeWJNw23rPOrrw5BLqG58y7qW2pTWdq26z4ZgdB0UCwcKqUQQ7Hms3aGgCJBMcUOfEmgfqJQOLPVl2uNZhA8QQiu8Scr0V+rP5v0u+a2r3Uvrvgh60AN9QDp4p-1+aleWF3vDNBnAX0AKDsvW46gzACVOgU0WJAQdlROvVluUmYRssBW2jKVliJARaiIEhuNsh1DY0YS5CQ9baUrD5F9hgClA8SgqwNEcwjRUgdMqaPMoWjqR1ozLLaMAK51CRtHOFakSE1YLRN4YqmdJujGtNqIfxa3JaIDF2igxDolaF2rDGCanlwmxkFxqw1vqPRpmp8GSJTEWaw8cRZzYwHxlua8W3idNdJrwnIi1NZZEpMm3lC5s022VSCPkC-SETQw-wJgJvMzWQQsQxEMLjwOlA1RPw2iujVmxUANjy+mERgJVqvRBajGHGzfprgOyzIp+7mxCQYMywFlgUCgpQLzEHYcE8WkCBUewFF469TxLPTCNJX-FTiZxDJfTS5qG01Z9Rlg8QFNpsGsgsW8QRgCtvBFyV1tkLIerFoBJ74XK4TXrZhAG2GlO8DG9FmL1VGMIJtBvKbeeNm0miNwC2+7kMGYSbamy224zedqM0sAhgQ2yzSdq62kgLt-WmAdWVcBLbU+wvUbdrwe0ncXt-4+bYdXq1LbyMu2w0RCKm2kg5e4rHbbJtW0E6VAcvUHQNzmpSthtmvJHfdqXiMJqQaO06CkUx37BFtEwJVvjGCAjokga23mEtQw3wSidW22ZOTtkD7qxKLEAhmGip2asVJhpFKUZg7H+B7JnaNGSui+lZyNpBijabWISpWIDAsoVJHSF-RqYwQNmQbTyJV00k6avMT4HSCsmwAMwQwLxpZzCBi9PCTOpQCDo3EODL0Z-Q0uDEhhm6+tN4skek290o7xAHUarUoAczah7uFWpnj7pN7DAPd5UMXgpV91awogS1dpswhEKGlAgsoMmIlkd1cYYMyQbAKHtRiOBq9PGYPc2At489Nsp2evRzCb2TAascPXrF8EgC6IMwGzL4BZFHCEBoAXwOJqdkb2BB5AgFeQOICx4fCy9goyaMAARpV7oMPGalibtgXFJWMXKhvT3t4wRJrMD6ePbzCT2fAQEzmLvXuGkoJkE8uk-vldqjCnpIErO0-X336D9AesEe6bVkCf21gX9kQfoGmRl1y7jyrOnYub28wq8Ns8EUERYL20F4aM1SRfeIH6BFAQEmahGu03FbUsIqyvankgc3CnZtVGBhfQoGwO4HadFBtqDKBB0TBqW4O9IA-sb077JgjCE0NWVIObZ4IBDPqvG04M-77pICIuvkBjqbIlebelXtqsV7k95D1PffWbvIz97vgSYFMBsw2xCLrWXQU7Gob3AgJLQumR+ErChrNDGMQAA) |
| `lab3/01_minilang_interpreter.py` | the same lab in Python | run locally: `python3 lab3/01_minilang_interpreter.py` |
<!-- /playground-links:lab3 -->

### Rules

- Forbidden in TypeScript: `any`, `as`, `!`, `@ts-ignore`, new `@ts-expect-error` lines. In Python: `Any`, `cast()`, `# type: ignore`.
- Do not edit anything below the `INSTRUCTOR ZONE` line.
- A step is done when its line says `PASS`. The lab is done when the last line is `DONE`.

### What to do

The parser (with `let`) and the type checker (with T-Let) are given and work. Write the evaluator:

- Step 1: literals, variables, `+ - * >`. A wrong tag at run time is `Stuck`, not the host language's answer: `"Ada" + 1` is `Stuck`, not `"Ada1"`; `"3" * 2` is `Stuck`, not `"33"`.
- Step 2: `if`. Evaluate the condition and one branch only.
- Step 3: `let`. Initializer in the outer environment, body in a copy (`{ ...env, [name]: v }` or `{**env, name: v}`).
- Step 4: `run(src)`: parse, check, evaluate. If one stage fails, the next one does not run.

Expected: 0 type errors, `PASS` on all four steps, `DONE`. Python needs 3.10 or newer. Fill in `lab3/REPORT.md` and push it with the code.

---

## Set up once (about 5 minutes)

### 1. Tools

| Tool | Needed for | Check |
| --- | --- | --- |
| A GitHub account | your private repository | you can sign in at github.com |
| Git | cloning and submitting | `git --version` |
| Node.js 22 or newer | running the checks locally. Skip it if you only use the Playground | `node --version` |
| GitHub CLI (optional) | creating the private copy with one command | `gh --version` |

### 2. Clone this repository and create your private copy

Replace `YOUR-USERNAME` with your GitHub username and `YOURSURNAME` with your surname. Run the commands one by one.

```
git clone https://github.com/Fred0399/modern_prog_lab1.git
cd modern_prog_lab1
git remote rename origin upstream
```

After this, `upstream` is the instructor's repository. You can read from it; you cannot write to it.

**With GitHub CLI** (first time only: `gh auth login`):

```
gh repo create modern_prog_lab1-YOURSURNAME-GROUP_NO --private --source=. --remote=origin --push
git push -u origin main
```

**Without GitHub CLI:**

1. Open <https://github.com/new>. Name: `modern_prog_lab1-YOURSURNAME-GROUP_NO`. Visibility: **Private**. Do **not** add a README, a `.gitignore` or a licence. Create.
2. Then:

```
git remote add origin https://github.com/YOUR-USERNAME/modern_prog_lab1-YOURSURNAME-GROUP_NO.git
git push -u origin main
```

Now `origin` is your private copy, and `-u` makes it the default target of `git push`. Check with `git remote -v`: you must see both `origin` (yours) and `upstream` (the instructor's).

> Do **not** use the Fork button. A fork of a public repository is public, so everyone would see your solutions.

### 3. Give the instructor access

In your repository on github.com: **Settings → Collaborators → Add people →** `Fred0399`.

Or with GitHub CLI:

```
gh api --method PUT repos/YOUR-USERNAME/modern_prog_lab1-YOURSURNAME-GROUP_NO/collaborators/Fred0399
```

Only you and the instructor can see the repository.

---

## Work

You can mix both ways. What counts is the content of the files in your private repository.

### Locally

```
npm install
npm run lab1
```

`npm install` is needed once. `npm run lab1` prints one line per file:

```
lab1
  01_narrowing.ts                      not yet   4 type error(s), 3 PASS, 6 FAIL
  02_unions_illegal_states.ts          DONE      0 type error(s), 5 PASS, 0 FAIL
  ...
Core tasks done: 1 of 4
```

To see the type errors and the full output of one file:

```
node scripts/check.mjs lab1/01_narrowing.ts
```

An editor with TypeScript support (for example VS Code) shows the same red underlines while you type. Hover over a name to see its type.

### In the TypeScript Playground

1. Click **open** next to the file in the table above. The code is already loaded.
2. Solve it there. Press **Run** (`Ctrl/Cmd + Enter`) and read the **Logs** tab.
3. Select all, copy, and paste over the **same file** in your clone. Save.

The Playground does not save into your repository. If you skip step 3, nothing is submitted.

No Node.js on your computer? Steps 1 to 3 are enough. The checks then run on GitHub after you push (see [Submit](#submit)).

---

## Submit

```
git add -A
git commit -m "lab1"
git push origin main
```

- **Your submission is whatever is on the `main` branch of your private repository at the deadline.** Deadline: announced in class.
- Push as often as you like. Early and partial pushes are fine and nobody else sees them.
- After a push, open the **Actions** tab of your repository. A green mark means all core tasks are done; a red mark means at least one is not. Click the run to see the same lines that `npm run lab1` prints.

### Report

Fill in `lab1/REPORT.md` (name, partner, status, two exit-ticket sentences, AI use) and push it with your code. It takes about three minutes.

### Working in pairs

Solve the lab together if you like. Each of you pushes to your **own** private repository and names the partner in the report. Each of you must be able to explain every line.

### AI tools

Labs are "green" in the course AI policy: you may use AI for explanations, examples, debugging and discussion of alternatives. Say so in the report, and be ready to explain your code without it.

---

## Get the next lab

New labs appear in this repository as new folders (`lab2`, `lab3`, ...). Bring them into your copy:

```
git pull --no-rebase --no-edit upstream main
git push origin main
```

Your own work stays as it is. Published lab files are not changed afterwards, so this merge has no conflicts.

---

## Privacy rules

- Your repository stays **Private**. Check: the word "Private" next to its name on github.com.
- Never fork this repository and never open a pull request against it. Both are public.
- A Playground link contains the code. Do not post a link to your solution in a group chat.
- Do not publish solutions after the deadline either. Other groups use the same tasks.
- The only public part is the challenge in file 06.

---

## If something goes wrong

| Problem | Fix |
| --- | --- |
| `remote origin already exists` | You skipped `git remote rename origin upstream`. Run it, then repeat the step. |
| `Permission denied` or `403` when pushing | You pushed to `upstream`. Use `git push origin main`. |
| Git asks for a password and rejects it | GitHub does not accept account passwords for Git. Run `gh auth login`, or sign in through the browser window that Git opens. |
| I made the repository public by mistake | Settings → General → Danger Zone → Change visibility → Private. Tell the instructor. |
| `npm run lab1` says `Cannot find package 'typescript'` | Run `npm install` in the `mplt-labs` folder first. |
| The Actions tab shows nothing | Open the tab once and enable workflows if GitHub asks, then push again. |
| I cannot install Git | Create the private repository as in step 2, then use **Add file → Upload files** on github.com to upload the `lab1` folder. Tell the instructor, because you will not be able to pull later labs this way. |
