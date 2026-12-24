# 과제 10: 닉네임 검사
> 사용자가 적은 글자를 정리하고 확인한다.

## 만들 것

닉네임이 규칙에 맞는지 검사하고, 틀린 이유를 돌려준다.

## 조건

- [ ] 앞뒤 빈칸은 지우고 검사한다.
- [ ] 비어 있으면 `비어 있음`, 2~8자가 아니면 `2~8자만 가능`이다.
- [ ] 중간에 빈칸이 있으면 `빈칸 불가`, `운영자`가 들어 있으면 `쓸 수 없는 말`이다.
- [ ] 모두 맞으면 `사용 가능`이다.

## 시작 코드

```csharp file
using UnityEngine;

public class NicknameTask : MonoBehaviour
{
    private void Start()
    {
        Debug.Log(Check("  바람용사 "));
        Debug.Log(Check("   "));
        Debug.Log(Check("나"));
        Debug.Log(Check("푸른 하늘"));
        Debug.Log(Check("진짜운영자"));
        // 목표: 사용 가능, 비어 있음, 2~8자만 가능, 빈칸 불가, 쓸 수 없는 말
    }

    private string Check(string input)
    {
        // 여기에 작성
        return "";
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- `Trim()`은 앞뒤 빈칸을 지운 **새 글자**를 돌려준다. 변수에 받아야 한다.
- 글자 수는 `Length`, 포함 여부는 `Contains("글자")`다.

관련 페이지: [자료형](data-type.html), [입력, 화면, 저장 사전](dict-input.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class NicknameTask : MonoBehaviour
{
    private readonly string[] banned = { "운영자", "관리자" };

    private void Start()
    {
        Debug.Log(Check("  바람용사 "));
        Debug.Log(Check("   "));
        Debug.Log(Check("나"));
        Debug.Log(Check("푸른 하늘"));
        Debug.Log(Check("진짜운영자"));
        // 출력: 사용 가능, 비어 있음, 2~8자만 가능, 빈칸 불가, 쓸 수 없는 말
    }

    private string Check(string input)
    {
        string nickname = input.Trim();
        if (nickname.Length == 0)
        {
            return "비어 있음";
        }
        if (nickname.Length < 2 || nickname.Length > 8)
        {
            return "2~8자만 가능";
        }
        if (nickname.Contains(" "))
        {
            return "빈칸 불가";
        }
        foreach (string word in banned)
        {
            if (nickname.Contains(word))
            {
                return "쓸 수 없는 말";
            }
        }
        return "사용 가능";
    }
}
```

</details>

## 더 해보기

- `TMP_InputField`와 버튼을 연결해 화면에서 검사한다. [버튼과 입력](ui-button.html)을 본다.
