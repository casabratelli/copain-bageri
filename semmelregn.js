/* Copain – säsongsanimation i utvecklingsversionen.
   Nyårsfyrverkerier till och med 1 januari 2027, därefter semlor.
   Semlan är en frilagd version av illustrationen som Copain tillhandahöll. */
(() => {
  'use strict';
  const actions = document.querySelector('.hero-actions');
  if (!actions || typeof Element.prototype.animate !== 'function') return;
  const sprite = 'data:image/webp;base64,UklGRholAABXRUJQVlA4WAoAAAAQAAAA/wAA/wAAQUxQSHcKAAAB8IZtnyFJ/v9FNkfds+N579ha27Zt27Zt27Zt296xZ9k7PduqVt33Kx5UVVZl5Cui3882IibA/Of///z///uy3iPHbXDU8bvsd+Lxu2615UbrbjS+tqzLFFWNWOfgG9+bNntxRzbTBmSampYs/nfW29cdskJN1OWpGDR584ue+HFxO0lms4hLKx2L3rxgw75KRVEQRP03vvO73xopREHmggBIEhTUf3Ta+HKNgrB6ykkfL6EIETdPXACUzunXrFnV9SgfvvOjc9uFAPOxxMglfr96bNTFGHbJL81CAGAuwCQBMPvTQX26DtGALc77FAIAdBZg86tbVXcNoskXf9YoAoAuA4AsvmFCV2D0RVMhRK5TBADy+317hl1khh7xDQW5TCNom68fHHRmpfc7BMxhKYHESEr26bEhN/EjC7DkcIPER2uE24ofEEkQTBJx5JftqwJtwgcCgCmNBdZdOyzIhjxPgBoCxGuTAqzPw1mqCcjbw4Or/OQM9CCBO/uE1oQZ2QSANHTcUhtYo75NhCkE22/qF1YVtyCBdIKd13UPqq3nakOw6aTygFp/umRLgHQR8ucm4bTWzwIqCQD5SPvxyFCa8hlBHZHLuPf3D6OhrxF0EK4wfvb22hBa6i7AiXRK26lR+PS+qU0x2tmTg6fm+nYCLD2QMmZPC50el7cRTNQJkQQgn/YPm+5nNxMJuZkIGvcNmorjmwhQc4A/jQ+ZfesFLD2gAYHs0QGz1hzLBKGGvS5cBrwhTIY6wj5YHirR6e3ww1u9QmXNBUyGasj3gwKl9hmBJ6YODZSDWgB6gbNGhcmwL5kctJg5MkyObgPoB/l56SAZ8gWTS1rEGft+7yA5tA1gyt2RG6IQqXnNgvEB95wFXpwYImv8TY/gh4NqwuOgThRD1aT5gQnBcY4wllB9+W6nirCIbrWMLaIe7d+n1wZF5WMOQBlI+4OjQqLHaw7oK/x88/JwqHmvGPrRLtojHJb6pAhv2rkbBsPQX8RLtN8sHwrL/UalkRT5Qp9AWK1OdEJyaNgsEJb7PQ1wwcWmbQJho3/pNvSQH4YHwlYtCSAWkE/T37cKhG2bE4ivkfy4ZhD0eRyOqGy/XzEAul+aAZIDlKI8Veu/vRoAwAGkAkiO9Zt6b9JPAroIKo3sab6rvI2lRCnUBi/03YoL/QbwLN+dmEUO/NW2n+e6vyA5AHzFP1b13KDvWBKPgtNHe27VP3wnXw7y3OnCvACQANwCnKK9tyryWtl9Vh/XW/czfqt6pgAB+rnj6bXKvVb9XBw4AX0oC/ar9FnFYxYolJuYs4BDlPojyjxmLpEC1AYO0c5dyWfbNhdyHknRZXQc5bNR05iWhEHHDvNZ5YMClEp8Af6zjs/MkZ0qOW4f7+G19erBkklpAEdQSBzo2Md4fenvxTFX4VT7Xn4ru7p06XZLLvVaZNaus+4BRUlxbttnq31mzFLvpYBAUSJpkp+H+mzoYbctkBRQmb9W8NfA3T/ptMIUoqi0Z87s6amyzd9vEToJlACqsPmCXl6KdlgggCsohgRUYeaMCg9Fu80nnKH+f+/pm8jUnLhQAFBPIFXgtJU9Y6ovbxWACQMeyeKhWr+U7VtPgMEIZLOZc6t8UnHAIiIsAC7eyycbLSCCAzJrfX9M/oIAAxL57cfDfDH6TQIMDQLATd39MPA5gCUG4CcCJAH+u4sXolPbS4Zi4JG8APjTMj7Y5DeWCgDod4B3ddev31sWYC5QAvocOajfRb+9MsyP4giqKKlhThYzN9Gu57O2AEGdUg0A8sPKyh3ahEKBCvtSb9Um/8jgQfM+mkWXIRs+9p3eik2cSoQOKY3b6RVdlAUYvvaZ7mr1+9yCASz1W6q1bQO1AVSivbtSqcp7BdRWKZk5VqkJs6hPYSCOSOrYtpdSe7QiDqAK4ikIe1e5SlWPW7AgcmMA6QEKUBf5ZpBKg3+MgfwFAKYUuXnSiSTYtKVKq/xFIA/yM+3IpcoAT1NpjzYAKEQFAVBr2Fd6anRYpzaqy7ShGp2BQgQIBA3rVleoxwsWAGMCOUCAgGT7HgqNnS1g7MCRCxTaPsMi84UkEMs+U63P4VkgXqLwXK58OUCfE5AcCvlTJFax8yarE11HB+Adlg5o2UadAV8KgKQYjkD2CHUmLyIAJJMsvGOvUWfFvxBShH2lmzar1hEAgxn26/7abJth8CKezBiuzS5tCASgZIgFcO4YbbZuCQWWjnlQQKYO1WbDBiAQ3FRp1ToAaQP8QchP/9Nm6K+SPq9Cpg7VZuB3AoYzILNGaTNiOsOKc8doM2Z2UQgcLJykzciZAYHkAHDGKG1GzChKVRHHHAQgX/fTZtD3QsW1Qc67vbTp/ZGFYurmPFKhTffXQ4pA9lSjbfm9gdW0lTrmZOQGE/9YUZ99OnIQSvbbQfqsW8+gur9Sn74fW5AkALcAaCDiGjM7G32jKyQPveS+nTpCIbNrhu4hbxEAvHBDpNGEeTaP23mAWKQXlmxgNK59Ow1kHsRzX9yDfbO3SubCdJA5SFUaW/Y2Oq9VJ26hAJMAFAIg7wxQquYtS7gU1ysA0Li70fo0AiAB53wKAPJ4T7VWXEAAoSI5ACAL1zRql98oOYpDB1xVrpdZfo6AegNACcSdvADkucFG8ei8LHWjAvx1JaP6wNdtOkSc0BCQuRtHkWpm1ek2Fd4EMsdFRvsd/5JQAEohz9Qa9cuOaiQCgcVD5m9gPNjtys5AKKVdtEt55AHT/2UCQSL/HBAZP67zG5WAMpI5s9J4suKiTh3giIgr0nBWjfHmoNeJxAAkR0eclZbTq0zkDbPc50RotF/R03h1/dk2KTe1kJzOW3obv0ZbzbFAUkhOSxFSnhpgvLvFNAkG0n49wXh4059tUVKM5ohH2tkbGh9HKz6REQB+Qjw7a7vIS8bUHDaDAHIAelly5McNjb/X+FRYhHiGpO14cQXj84nPdQgY1zuW004ZaPze59w6QRzdUYoZF46PjO8rt/6UnkRRsJl7ppSZEBx92xJLeIBFiG379pheJhC77fBBRgioF9vK4lcOHBKZcBy4zzsNFCAP1BNp+PiKdXqZwOy78aUfNFghCd1AK389uG3fyIRmZEzUZ6eXGyyhnG395vK1u5lgrdniwd8pVBoQi7oX9x0cmXCNjKle84ovmqwoBABznjl1rV4mfMsG7vDA3wKkDiCRnwDEtr2zYrUJ5cqNP8gCbgFFAQAlr7WC1ukP7bW0Cenhl88XKRXgAgBK+9zX7rzpwefeePOFO8/dbWyVCerIVK5238JOa/MAQA5AErklQRwAZN1Lh03qVV5W2a1XTfcyE+TVUw5/eU6rWCu2oIgISRQZIy7ZNuOGtXsZY6LIhH2P8Xte/fxbrz5+6x0PP/7Ua5989d3PC/5Z3NDS3tEJsVbIApLX5go7Gn59/sjxFcZEkekKlnXr1bOqrKyiqrpnnwGDh0xaY42Ndth7/0NPv+KBt2b8UdecaWltbV5S/+fs6VO///Kz915+4e6LD99iVM/ImMh0NSNTbHmvkSusudW22+yw7WbrrLnC6OHDBvXrU9Otusz85///4goAVlA4IHwaAAAwcACdASoAAQABPl0qkUWjoqGUunV0OAXEsbdwuEB4Lo6YD8Xx/Ou5J8avn8X18K+X6SvME74D4DeZT9qv1P95f1Af5H1Dv8B1JH7Jewj+yvp0/uP8KH7c/tx8A/8w/tn/d6wDhQP5z+G/uH8mv3H47ebvmm+VSMjlftmki5ffOjUCe/2hcFCsLnau/lqKGGOMpw78WPzzr7JKeLH5519klPFj7oij8PfWnsAickWepFlQzI/wj1ZccWR582QvcfAcXfZJTxWAW6y0QEZViJnBu6oJKqw3tVKB1rtmRqK8lzJZ+GTMUEaD6yABf4VANabiCCTVnnVIVx0/dbLTe3yrGD6vfeI2Rm76x4spV3ewoSX5JcRhBLtrqxXvHv09rexQ4ZmQ3MQ0Ko/H7aGqgt+2edeskhrNDjyARSjC9ewNIVkgN91BAGHjTfcBO+QDYy1Vgg0/NZl3rhCvXhLEtwYwo35wWM+r377JJfcblasKJU92Q5SU0V9jgz18fchcnQxYsEaPuFythf7YNxrSfnz+y96e4M2G+moOWl05oFSkZwljvDE6bS4CYaNvkZaIyT1DSlmkdxK7lHVccET5Pn+4GVC5xkmrTmdabE/wWsP9Aq2U0ESAFJUvdQnrAWFAi0rIh6GvOI8kuDRCLRMwLoHLqbS4JEQXZvHpnbRB6X28eDP10FkWniwUuJ3/JpvOqNrRvA/uJ/akUmZfni+sxqw1zALT+nf+yJTLvrI2WrFrEWW8pIorZs2mUPo90HV4nvhpAlIXirrg/wUyjLDaT06ZKl5yxx+cAEvrfidPYb6MEeBXmmcmNKGtfS473Qcl0VhZjaxit9htS40sX/9QHk979M6DO2Km1IPot2trtHEyd8lS6s51QUHnPqs+T7D5K6jO2cijwZK0gdiIHps96+fMsCeI1Dmpcx/7qhJUEZGKXAvn6qRj6TNxRz8syQlnHiLOaqE7tWUhA8yHwWxerPlcZ/y70G2EyY0DWA/oracF+3ELKdgQxjwk6e5hOfSpAehAI7IDm79pEQNntGuQlIZ/ex/zduUwkElqn/Hb7NgCfPeWzV9ij6zU92G4Zxo4ohq8yPjuIrj7Ezl/HX+E+HHTH5Ua89e76bk1Gm1OA7gznK1vJeJ1VSGtgHtrIyPnlkkiL9ec5qtkbePXEGiKiUE/cEMsI+TMwVfrnthmkrre5qtklPFj886+yGAA/v91GAAAACRMzY9uUQRp4j7htBD5kF/Sm+YmxtqdDiAao0bVsxL0F+5q35CDQxoDfB6lqgtYVgJlnupuc6YGh3r13ZFqhkCmuKjMbVXKWKh06GHILcFOwssV7oFRfEk8C7fUREY9IlF9sK2UaX4yH1HHH7TF6McEZ9/Fr61qoz5DS1Yzu5fKsi/yBu5ng5PZaJh+FJkCnYpKxe/7Utn2BTSgInmqWK0uX6FKhB0Pt2/VsChAIHZ20Yd17PcPy0T9BO8dO2gVNih1AV0q85EEv6Hl3XjjWgL9s6WH70+nayxcCv4rRkLwGATeO6AVpHvj2FiRc3LjCXh8g+7gQixzWVT75mG2ACXdbiN7viZIDmQwAbP8lApLL5v5h9sJHckIaryK+Iyo39T37gr9wzNlJ1CKUI5zFQcXf3PZeu/mbQkPduF1TjMXgRj5A2aC/86NGI8uWPaFPoaZKdA+jMaZMEJKeWgVMmEyK33YH+bpcqF2DXrzSTTxxvRn1GDo41T+1ValZRu308cc0+avJ7Dzt3WOd4GrG2gp80m/OQuQOgnWE72LeQ7s4hqDg50zx/BDcmEGfuP30fD2cW2s8c/rPuuWCnEaTzsfgYy0Gt26szu/ClujL7Cl+e++A+9G9VJskRG2GPYZDiZv/kN/FiWbzEcrXy9KoOwzLzDo8+306eITyQ2mIdn9NeR7tjrLSdPgO5T1JoIsbefnN6VUAa/coVKt03sN1YhTi5QHD8P7ZGb0jltNusw5oPtjEQyfcxChvCY072sdI0DVBxRXLUnivbjoISw+YBE/bkp0ZnYFwJhEDh0GFkewRRb7ad6LCgoOnjvBtCNteLhR5YZM5F/VP1ZYMTbFg95gRmwNBme4Tk41QoAwv4mmYWGMeqBLbjMi2WUHjWk5zz74mTyjZ0Rvw7mtHTcQXjr87KCxiKeAk4uX3P2o79VC1T8Q+657V/lS6FSzi69ITorvmPLZkBnaCc0cE6bvmYXR/bkTILZJrVWgUlllT+eFotCSG/lIq7gxRbDi1mS3tKYusmd0CF+tjJetr9yJQVV5TmoCg1S8QJO8BBvZwY8cr3ce+Q1OXGMiw1W+Xo2dDIL2cYzz6TLTCyWypxt4SOOfz12HN+zDOH85U7T/0mIv0svNNm0NEWAlRPSahwOTzRMD52jXXs93dZsAJgDM+wY1F3lENe8ZWPy1SdEr3x7ghgfFt5q4obPVmdVxA9dNuewM0DI0A5zDF8SqoKNCEJ7ebKA3y7uW0tuF2bH6KuY9QguWW4R6HBr+zTl0+qDxStbJTVYwr/96g5d+5TiMRaFFCUj8HAJAHZezPvYC+G0qVMuoVYSQKcfAXMoYfsr6pCVaaz7T0crrhQdga8Q5N+LKaaK7V1Jfpp0DzBlE24nfKqQCmhYd0NKN5EUfoAup5P+Ynf1u4wRsbPp7CmogWW2v1PsBvsJ4+4n1UB9AW7TUWDGgRQWhHjF3PYp/llYUJFO77H74tSffoGJhk5Y4CEPDQ3tAgfDVeYbDtZkc/UsqziGA7Tm/3riJMESANO/1ATkBW6C/g4ycSb666VciP+YbsMlfLzQK6cAYmdMyZu6gesqJSlSYurx1Ksc8BZ6K7se+LQyrnW9bvH5MZbyruQYxYXIbWS/2kEhfSXZ59TPHwYijyw5/73yq3TG6ENcB0WBxwmfAIulq7Gz9M6DXh3jrTTp8OsBFK0HdQtE8NBdk6fC4pOSZnfz8Gw69XUvSSGf44UAbkh6X7zAntcP8jVxF7+SCruIsXI2Unb0qWbY0b70QV8FcnXrJu8of4RgL9hN6PHLsxziGQqBcNwflx/C9gXfopJKklTWGU6gAcrzQp1v3YCVL2gFBK8vPBamu0/g8edEhn1nkpUpYp0LXzn7clkJd9q9/sALAC/4XKTrChqMV72wh40StIuvvkQOZTE+Z/T6mPBf1nhxQZDIpCWro5cETJiPnmqT9ww0g4W8ka0cKYLuD1/amyE12oR7TDHOMvMaI5e+D1gsXVQckEYs2qa9UDN1srz9+7TL5vRoCUb39km//9d6pnzSbdcK/1sb8ciuJ7FWdlG0vfOH6oGtKSM01gfBOoT/DKeXt8mIE3AATT32rROypJg19dWyoB00ZgbnPHmJsKBKzCru0tJLFVpzLRiUT1RpMpoQH8hHcWOLJl9R3Ex7B3PvVhEpqsMVZA82GaQ44UjIf+AJ627J3WkLM+7t1C0Sy931RQuBBcRho1prM9o66TuysP9DmgbZzn+70Sv/PPd9xgwGC16jeuoLHrlxEoB9UqvBtRpe/5REW4Rk0/9gEzDqnWt2JeoQtyy8t4nx3GEpDTJ1Fu5GiQgLASam4PiaMbHd7h685eSaemo8sqPvbhPdht2hEZ21LO1aO9ZQVfNxa5/lLKHy5mNe03h3PNyWq0bZh1w8je87DfquBKLXiR0FROnnfuxluCqrde+BvNX1Ukm1DWUPBqs0/BBRPhVEEQnf0sZYantRlNP4NzJFuxe3aqueVYqqIIZD8gMPjn63jMTDmLvTaSBFIbfE55uFCb8sKz9hK5RyjBcPOuviHHSJFs6UDSUEbhZCS9kvM6fvmY6QM7cbhrmYHwCA3EDfmI/wb7YZh/XohnxXyo//y4+39g/qraKelJzyVf5pZX/n0Jx6r2gWYZ4P8hpWLmi13oOCOAXQdRABkU9WQghTTuzDwaMaMOgXdF6+gAKbWNQrl0UCSeGmxaaoisq8uSY57B6vdLEthCR783xL32GJuJBnhWNdbjpv5gE1nteNbsUr4vbLGxz1I5A5ingrFR/546PBABKV4O6fBg8/PjJIlPuWhae71QdZW9L36cIjxad0zzSUS9rDpz1r2SUgi9+LQBx/zSBn6lfYrylUeBwWeGzvSF7ECxXFTiVhDWmvxKKqXDlcc3O/2khBIRx+lZOwOYKFNEj76Ou6oesDTTd3cz5SEX6rxkt4Qq61W79/2uP5NbXxxQHzGRS029Zcrv6AZIntZB9KcnuScAJiM/sbhhxfMpxH9AbDNlpylN1x/XUGqp2mHGArVtKs0QgxzjAInejk73lRnrnHCUXqxWHBOShH2FqQVZy+HTx4zZ20YK6B9t4oGoOOE4on5O+uYZxLsr7m+1cfAh9nxpNUfPQ39LoeY57AwD5dbAH4uFWJD2onU9CFynupDAT1gce4FkmKojq51g+P+5isPpSuFQu3rH6AlSlTvq7iJ8df1ZuOjxhYr8WzCwmJ0nBSTIpESH1p+DqpF5VSOgRWoz/eO5HWHME5MbD7+9xinlE9Y68/CazWpneB8jESVKZnu70m23Slnb+4PiTJoHsxpXRuzqf2Awq6NuvY6/ng45RNxqlYMKNpDVTV5uWlI2qmRCV5XuD2HUSWMm87WO22Mw2kte0oCV+5327jMYTUCdcv1iFgCPrWJpUG8XRGIXJqv1uAKXQlUumiSTUNAtaxQUBn62PEuDWFeNTA9fw1Gy8cH2oArc14gtydTInJRxSYB31EuVZIyYFchetIa/ijuc9heZcZN4AiOI0k17R1GkMmiXerj5KzI8BTf+31VLwhUrFCle935x9dVWWhgExqXdXGXlEqL1zWhNICgio84V/aTprajgreYU6bQtWiqqUp2y7mUqxPjSvsOSXDJHorCaa82iZTcCyNVFFt1LnP52r62LbX7cfmT2aBy4/ohM3NPsyT9ShIZvo0PTBq4+uCimDp4GsTT9n3EhhL9YAevfjz0zfJtoQDXNhi46pPDM1fCJPZj8YEcCk44HdZYL/H6tswcwmnPxoS1SP2IN2XwVFu4Cu+kYZfXKmG3JxCJM7h4jD8cp/ur9IStTDf+D1GlClUPlt8ai6U5y0OkX+ydzMd0HJskCG1vQfTVQl3bT0atiAMljI1cAGwTUZ/t/m6Hz9Vuciki5/bcLZvqaobirW9M5oThN+xCFp/3317MekinhI1ilwrKIz+cD0uO+aob2Zc9/ELzfPADl03fVKkxmXzmZWRKlqCSZchtPSYBProLDV0T6ic8a+kPRjW+2XMRX25sXSN08uLxK5yFT/0H35KZKtU+FWQf8PEa8a27cJDc5wqdM6HchgRnt/RNv2uKqYozCD28XpdT5IeMPbh5jGz5P2JYgx5iTcL/E4G7KMWoBlxPUpH8oK6z6RUirIfrTkCpWcdt7seu0Av9O+i7yZchHyFNHh3vadWMa5in9pAe/sANgosyMDFLG6O3zV56097kVjmrzeOVC4ABqilnI3lulWBdbL5sekTSsp327uswQw7OKfWrK0QOK53F2OlW7HdheqdCSKx9ApSdMRfsNPWAlPc2ab247Nm5VTtViOdbXbY144omZ25RwxFJO0buIUdhSviPuA3YSCh/hU4UWKoVVUtZ+/gaB2NgNEP9dOZH4oq010g50KrP+nOzCQf+gIc054tBlXkJK8qdyDqyaX0RIVd/su5uU8rF+rkhXl/xKKkDq1puYnWWk4drJfiAEepQp8GVO8C8PaHR7R4lSqmyfF0YHcagOOlo7qEp6n+5rv0kf7R8yPAcThiyMBy5S450a7AfbqyGRJftpOO7SCGCuA4D1vfpUslOf12/Z5rxREWIEYIqpPJ3FheL1HAyWAkS69mLQ5OmFaXk1MQ+jhpi2kNenSqqCWncbkNU9LIAC/sBOOHlAYoeQDe1CTD4QwzKTXu3luGOsCwSSV/X1Zc3V/cmosy5IGWwMHvliLxEu46Q5ApOac4zsAR1WexrqPO/hpgM/wSrW0U3DMyGD6A+gC6dEoepytGAGy8KFl+XiSC7pnBPltHuJpCVIj2bUE4e0lU3lFKjDc+xKK7X4qtqSgQUKwtVoY9/Ez+JTlNZ+FZGAcMbyVOusxQr9/TPP3JaBnLPk6A8QTsyOrdEcCn47oCRChno8smEAgfL3WV2Njab/nI4548ecK0CNo+iYQxLrfUpbNUw92zmRl2clvvCBzTk2v1p3+EUbkmAEd3/icImxJh4SRA7tDtndutzhcrfZma6uZ/WQeMZWcz82IQVDrxD2NuRq4zoqNkeEoiGOn3a9VPV9c+w018JGJpv8CjnGO5wdWFGkF4IZ8ELNeAcdLvyS3j9SrkMNx5PCeuEcSwzma5FYMpUqm2wiTG8uQ4VzQopuQV3NTNRzaL3hGp9hUQ66UeHu6V54yw+ykZx3EhW1IAwUW3me4xpoW2DaO7nlphyk1FSgM4YC+Yqtis/hBOSMLLJhUdgNjHKg2KbhiqGWITo2Z8ShbTwolFDAbGP2N7W227yxTqS3ABq2EnlghrfYSJABEW0NZi+M6mZsfDs6/IWTX0/nAAFvQynPYgILMOTKN5Z5qggkA3rzvMemXgRAoBV6d1Oc44T88L3JUQOLtXgdA5B7E6zauHViPG5T56+8MvsbFwE7H9UjVL4/HMYKMnSggXBGM73gEMSEA+3PNHlREU16SmG+97n4Pjn3nxAt004AtjeeHxRI23hTvuGt59ZWwlmsh1dgyYEOVE/7Uyy5o7QoJp2jehIL5ne6gxJ2vp6OWC86DlS+6mMLMUydEV1A7yq6ufSbnF+Kyj55Tr6e3+ZHwB6cG0zi96m4CoJWZ7uxq1qKsjMwgLIyXJOcxeEAfzA6i3J+4xjoxuJXqAQMsLMHGL27+t2Pcp9DdLxdlx23OYmQLvxr2n2VD2yqHAs1kw91Xr9Pg+GqfvUFle+1t0b4awJMKSCy+u/blElbpCt6j9T+Jw5aEar7jjWLNCInacohc+YFRaG+5l6236ab6EYEbNScDN29hieWLsp1RNOMVj9tn58mr5MGTiQAQd/JpFz3JnrE9t5E9600C9jp+lqKlWdUPfzItq30MxtPhZbo4M1rso77XNzpduyi26ZMqeTVlfAkFmU21ItlEsPTQTcSClRKCiNEniIXUfHEAJzV2Szh5JssGvCIScsxYRejYdZQNcbp52piNwKo61x4AhiN3JtCiGypRSDyBLE7gl2Uq+J0MwTYVP+2MFzlBHnr66dcVqTszfHfgR2Ng1aunwW5eCWX7RnIdw6bJWY/zbB6EYGa2FElNaLb1jtCh5MJpf8CznHWyDQeAajJddl08bC4dmlr8f4C2gW7XIa2Sm2CGjl0wvqe13K0uhtpTFlB/NrbVYgPYzLxH8Z6R25ndIQ70TvfCSom8lB4xuLl8nA3nq0GJ67YNSTluIwGhp+m1pJ6JlGy6sRBxlrgeap9O5TUffxqKZ+wd28vt+dzS0lRykC9msbhq7eQeL7AuYXMTFA/5kErKOj3HGvhWbNyw0wGe0SAr1VNqchKAxCJp2NJgjXxobctxth5ugYf3X3O3h3QwsDpeAjNqf//sbihnQ/9MqnziPLOwW9pofLNeqU5CFD5TKFIvKgKT/q8sdZnL2NB03BigEHZXi2nYtobH67F5AJgTkaCO16N9LhdtIvHlBTNziaaqC8Ece0oOWhyNgheJLSI/g44jNM22fxxoHq3fGaCSTrgGY/V/1gth2ylrXgqQMMFkZqkRz8pMBtnePH1wKMJmhlYw83TyRbIxxaYLiwvWhqlnIWdFx5cGeimHpFzCujySW/SIeD3F4ns9KlWydv2RO78oUb6Yn8JvEzn+04tp18nh2VV5cITuBiW7GsKd2LB6h6bSHfMlsPMHUz9Amgj/4vk/FHOe1RPeUgdEDvqFz6yJfxP1YYCeh4NJIw5bzrgSZktzFfzCRQ7P02p2XbU3s4GjV1gO3ahs4shGthi/e1GT44kxpzaQXex3R12HW0ldpROrddXdySjslDFKYbmZsTZUZWij08juL3SlFRUaGcH3jEy8v2xyMz1OPZ4p+yg6pytk5TEonfVMzZqbgSQ8EEDak8ic5gjcVI7rgcbAo2MttNgi3ns63PEdP0rC7kFPUtqq4mgzl0UkszrDk9yCES4uUBQVxLpVuFxyktl2OqAPWKF+jJj1nDEQag5AcsdA4/gTV5Tty3GeNQMJaJ+J6+RGW05g47vZdZmz6lg+w4DMpGaXsSSRY+K+VVffPhLXL/USHBIZaolhsplxmtjWFr3SNI89qjNVhDo7ZLMfonXzMyvmbuQeSJfHMHpDDL7N2nzRWr0Kv9e+yZ6XMXB/g53NG7FdRdoGCQFqG0QCsEvD6BmA3YHnR6xV4puUi3lQscyJehqLuhJ712JyLo48gHdpja/ZxdzvtkIS0Yn8fkYc/mw3esxL8/Ljq5WLb+imf3V7EJU6bZIPh7yd79Cz7E8NS9SvdRv6SdF33+X4StCJCAlepmiJkgWWzhxioMPDGQw/0eMJZ9G/7vMefEXU5/VQGfjAdXpT2EttjaDb/qwEsBVXKqD0hPfw+aFj0aVBJrXHAi3pqtu68bYhlQrSilj0/GYcMSMaM3wTWwt8nNwov6uM/Ers4mGRE+W6FcKNLDoNJSF/ZSb465EdjoNS67hz6wK/xJoLC/FknUPY9Asmtd58lyFbw2dp1qVkcswkW68ORZRc4sapMzoMwDLNuTzRnOk35+I6h42IqcN7TYb0BieLUeYR1mXFZJT/JgRDLUI61erg8o0aS19oyzH/DS//8HV//n1L//4J7IJ/seknKkzJKvTb2E45L8ooqTbZN4XHyAxwBN0ytn0ICSYt5MAnbd+OPXtcI7l4fd8/ojcJ8mslPjXHTzTQ9LFddbPWvPnzsT/8WaOQyZrrj966ZvkoBW4+9O4aqoFkfV/e3W/Gta7u0Zamy6Veg5vx3jevWsN4j7uK6A4gB1XrWEsWhBbshpNij7V/D7Wd99fcVPv8f9yqM4BfpqM6thnq/46Z/xVitbvmSqzSHR+2JI63T8EdfrQIfzTJOt/8hs0zYnakUIa+WsbmgXPz4UjVfyOmCQAAAAAAA=';
  const preload = new Image();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const stockholmDate = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Stockholm', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const season = () => stockholmDate.format(new Date()) < '2027-01-02' ? 'fireworks' : 'semlor';
  const names = { fireworks: ['Fyrverkerier', 'Fyrverkerier igen', 'Stoppa fyrverkerierna'], semlor: ['Semmelregn', 'Semmelregn igen', 'Stoppa semmelregnet'] };
  const seen = new Set();
  const key = mode => 'copain-seasonal-animation-v2-' + mode;
  const hasSeen = mode => {
    try { return seen.has(mode) || sessionStorage.getItem(key(mode)) === '1'; }
    catch (_) { return seen.has(mode); }
  };
  const markSeen = mode => {
    seen.add(mode);
    try { sessionStorage.setItem(key(mode), '1'); } catch (_) {}
  };
  let layer = null;
  let finishTimer = null;
  let autoTimer = null;
  let frame = null;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'text-link semmelregn-trigger';
  button.style.cssText = 'appearance:none;background:transparent;border:0;padding:0;color:inherit;cursor:pointer;font-family:inherit;';
  const updateLabel = () => {
    const mode = season();
    button.textContent = names[mode][hasSeen(mode) ? 1 : 0];
  };
  const stop = () => {
    window.clearTimeout(finishTimer);
    finishTimer = null;
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
    if (layer) {
      layer.remove();
      layer = null;
    }
    updateLabel();
  };
  const semlor = () => {
    const small = window.innerWidth < 760;
    const count = small ? 19 : 30;
    for (let i = 0; i < count; i++) {
      const semla = new Image();
      const size = (small ? 58 : 66) + Math.random() * (small ? 43 : 48);
      const left = ((i + Math.random()) / count) * 100;
      const delay = Math.random() * 1350;
      const duration = 2900 + Math.random() * 850;
      const drift = (Math.random() - .5) * (small ? 110 : 220);
      const tilt = Math.random() * 120 - 60;
      const spin = (Math.random() > .5 ? 1 : -1) * (140 + Math.random() * 200);
      const travel = window.innerHeight + size * 2 + 20;
      semla.src = sprite;
      semla.alt = '';
      semla.draggable = false;
      semla.style.cssText = 'position:absolute;top:-' + (size + 10) + 'px;left:calc(' + left + '% - ' + (size / 2) + 'px);width:' + size + 'px;height:' + size + 'px;object-fit:contain;opacity:0;pointer-events:none;';
      layer.append(semla);
      semla.animate([
        { transform: 'translate3d(0,0,0) rotate(' + tilt + 'deg)', opacity: 1 },
        { transform: 'translate3d(' + drift + 'px,' + travel + 'px,0) rotate(' + (tilt + spin) + 'deg)', opacity: 1 }
      ], { duration, delay, easing: 'cubic-bezier(.36,.1,.76,1)', fill: 'both' });
    }
  };
  const fireworks = () => {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'display:block;width:100%;height:100%;pointer-events:none;';
    layer.append(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const palette = ['#d3a047', '#a9762d', '#a54c46', '#762c35', '#507151', '#fff1d2'];
    let width = 0, height = 0, dpr = 1;
    const resize = () => {
      if (width === window.innerWidth && height === window.innerHeight) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const bursts = [[.19,.33,.06],[.77,.27,.68],[.48,.46,1.31],[.82,.60,1.98],[.25,.25,2.52],[.56,.23,3.06]].map(([x,y,launch], index) => {
      const count = width < 760 ? 38 : 54;
      const particles = Array.from({length: count}, (_, i) => {
        const angle = i * Math.PI * 2 / count + (Math.random() - .5) * .17;
        const speed = 125 + Math.random() * 140;
        const color = palette[(index + Math.floor(Math.random() * palette.length)) % palette.length];
        return {vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, color, size: 1 + Math.random() * 1.35, life: 1.08 + Math.random() * .52};
      });
      return {x, y, launch, particles, origin: x + (Math.random() - .5) * .15};
    });
    let started = null;
    const point = (p, t, scale, x, y) => {
      const travel = (1 - Math.exp(-1.05 * t)) / 1.05;
      return [x + p.vx * travel * scale, y + p.vy * travel * scale + 55 * t * t * scale];
    };
    const draw = now => {
      if (!layer) return;
      if (started === null) started = now;
      const t = (now - started) / 1000;
      resize();
      ctx.clearRect(0, 0, width, height);
      const scale = Math.min(1.35, Math.max(.62, width / 900));
      for (const burst of bursts) {
        const elapsed = t - burst.launch;
        if (elapsed < 0) continue;
        const x = burst.x * width, y = burst.y * height;
        const travelTime = .57;
        if (elapsed < travelTime) {
          const progress = elapsed / travelTime;
          const tail = Math.max(0, progress - .16);
          const originX = burst.origin * width, originY = height + 24;
          const rocketX = originX + (x - originX) * progress;
          const rocketY = originY + (y - originY) * progress;
          ctx.globalAlpha = .85;
          ctx.strokeStyle = '#b4843a';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(originX + (x - originX) * tail, originY + (y - originY) * tail);
          ctx.lineTo(rocketX, rocketY);
          ctx.stroke();
          ctx.fillStyle = '#d7a648';
          ctx.beginPath();
          ctx.arc(rocketX, rocketY, 2.7, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }
        const age = elapsed - travelTime;
        for (const p of burst.particles) {
          if (age >= p.life) continue;
          const fade = Math.max(0, 1 - age / p.life);
          const [px, py] = point(p, age, scale, x, y);
          const [tx, ty] = point(p, Math.max(0, age - .095), scale, x, y);
          ctx.globalAlpha = Math.min(1, age * 10) * Math.pow(fade, .65);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.stroke();
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, p.size * .72, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (t < 5.2) frame = window.requestAnimationFrame(draw);
    };
    frame = window.requestAnimationFrame(draw);
  };
  const start = () => {
    window.clearTimeout(autoTimer);
    stop();
    const mode = season();
    markSeen(mode);
    button.textContent = names[mode][2];
    layer = document.createElement('div');
    layer.className = 'copain-season-celebration';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:1000;';
    document.body.append(layer);
    if (mode === 'fireworks') fireworks();
    else semlor();
    finishTimer = window.setTimeout(stop, 5250);
  };
  button.addEventListener('click', () => {
    if (layer) stop();
    else start();
  });
  const schedule = () => {
    window.clearTimeout(autoTimer);
    updateLabel();
    if (!hasSeen(season()) && !reducedMotion.matches && !document.hidden) {
      autoTimer = window.setTimeout(() => {
        if (!reducedMotion.matches && !document.hidden && !hasSeen(season())) start();
      }, 400);
    }
  };
  const enable = () => {
    actions.append(button);
    schedule();
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        window.clearTimeout(autoTimer);
        if (layer) stop();
      } else if (!layer) schedule();
    });
  };
  preload.addEventListener('load', enable, { once: true });
  preload.src = sprite;
})();
