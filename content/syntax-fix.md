# 틀린 문법 고치기
> 자주 틀리는 코드와 고친 코드를 나란히 비교한다.

## 고치는 순서

1. Console의 **맨 위 오류**를 더블클릭한다.
2. 표시된 줄과 **바로 윗줄**을 본다.
3. 아래에서 같은 오류 번호를 찾아 비교한다.

## 기호를 빠뜨림

### CS1002: 세미콜론이 없다

```csharp error:CS1002
int hp = 100
Debug.Log(hp);
```

```csharp
int hp = 100;
Debug.Log(hp);
```

### CS1026: 닫는 소괄호가 없다

```csharp error:CS1026
Debug.Log("시작";
```

```csharp
Debug.Log("시작");
```

### CS1513: 닫는 중괄호가 없다

```csharp error:CS1513 file
using UnityEngine;

public class MissingBrace : MonoBehaviour
{
    private void Start()
    {
        Debug.Log("시작");
}
```

```csharp file
using UnityEngine;

public class ClosedBrace : MonoBehaviour
{
    private void Start()
    {
        Debug.Log("시작");
    }
}
```

### CS1010: 닫는 큰따옴표가 없다

`"시작`처럼 글자를 닫지 않으면 난다. 이때 `CS1026`, `CS1002`가 함께 나와도 `"` 하나만 넣으면 모두 사라진다.

## 기호를 잘못 씀

### CS0029: 비교에 = 하나를 썼다

```csharp error:CS0029
int hp = 0;
if (hp = 0)
{
    Debug.Log("쓰러짐");
}
```

```csharp
int hp = 0;
if (hp == 0)
{
    Debug.Log("쓰러짐");
}
```

`=`는 넣기, `==`는 비교다.

### 오류는 없는데 항상 실행된다

```csharp given int:hp
if (hp <= 0) ;   // 여기서 조건문이 끝난다
{
    Debug.Log("항상 출력된다");
}
```

`if`와 `for` 줄 끝의 `;`를 지운다. 오류가 아니라 경고만 나오므로 찾기 어렵다.

## 자료형이 맞지 않음

### CS0664: 소수에 f가 없다

```csharp error:CS0664
float speed = 3.5;
```

```csharp
float speed = 3.5f;
```

### CS0029: 다른 종류의 값을 넣었다

```csharp error:CS0029
int hp = "100";
```

```csharp
int hp = 100;
int fromText = int.Parse("100");   // 글자를 숫자로 바꾸기
```

### CS0266: 소수를 정수에 넣었다

```csharp error:CS0266
float time = 3.7f;
int second = time;
```

```csharp
float time = 3.7f;
int second = (int)time;                  // 3. 소수점 아래를 버린다
int rounded = Mathf.RoundToInt(time);    // 4. 반올림한다
```

## 이름이 틀림

### CS0103: 그런 이름이 없다

```csharp error:CS0103
int hp = 100;
Debug.Log(HP);
```

```csharp
int hp = 100;
Debug.Log(hp);
```

### CS0117: 그 클래스에 없는 이름이다

```csharp error:CS0117
Debug.log("시작");
```

```csharp
Debug.Log("시작");
```

### CS0246: 그런 자료형이 없다

```csharp error:CS0246 file
using UnityEngine;

public class MissingUsing : MonoBehaviour
{
    [SerializeField] private TMP_Text label;
}
```

```csharp file
using TMPro;
using UnityEngine;

public class AddedUsing : MonoBehaviour
{
    [SerializeField] private TMP_Text label;
}
```

## 함수를 잘못 씀

### CS0161: 결과를 돌려주지 않는 길이 있다

```csharp error:CS0161 file
using UnityEngine;

public class MissingReturn : MonoBehaviour
{
    private int GetDamage(bool isCritical)
    {
        if (isCritical)
        {
            return 20;
        }
    }
}
```

```csharp file
using UnityEngine;

public class AddedReturn : MonoBehaviour
{
    private int GetDamage(bool isCritical)
    {
        if (isCritical)
        {
            return 20;
        }
        return 10;
    }
}
```

### CS7036: 넣어야 할 값이 없다

```csharp error:CS7036
float distance = Vector3.Distance(transform.position);
```

```csharp
float distance = Vector3.Distance(transform.position, Vector3.zero);
```

### CS1612: 위치의 x만 바꿀 수 없다

```csharp error:CS1612
transform.position.x = 3f;
```

```csharp
Vector3 position = transform.position;
position.x = 3f;
transform.position = position;
```

`position`은 복사본을 돌려준다. 변수에 담아 고친 뒤 통째로 다시 넣는다.

### CS0165: 값을 넣지 않은 변수를 썼다

```csharp error:CS0165
int score;
Debug.Log(score);
```

```csharp
int score = 0;
Debug.Log(score);
```

함수 안에서 만든 변수는 자동으로 0이 되지 않는다.

## 관련 페이지

[자주 나오는 오류](errors.html), [기본 작성 규칙](syntax-rules.html), [문제 해결 규칙](rule-debug.html)
