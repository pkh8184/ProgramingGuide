# 이름 짓는 문법
> 변수, 함수, 클래스의 이름으로 쓸 수 있는 것과 없는 것.

## 반드시 지킬 것

어기면 오류가 난다.

| 규칙 | 맞음 | 틀림 |
|---|---|---|
| 숫자로 시작하지 않는다 | `enemy1` | `1enemy` |
| 띄어쓰기를 넣지 않는다 | `moveSpeed` | `move speed` |
| 기호는 `_`만 쓴다 | `max_hp` | `max-hp` |
| C# 단어를 쓰지 않는다 | `playerClass` | `class` |
| 같은 범위에서 겹치지 않는다 | `hp`, `maxHp` | `hp`, `hp` |

한글 이름도 문법으로는 된다. 하지만 입력기를 계속 바꿔야 하고 예제와 섞이면 읽기 어려워 쓰지 않는다.

## 쓸 수 없는 단어

C#이 이미 뜻을 정해 둔 단어다. 편집기에서 색이 다르게 보인다.

```text
class   public   private   static   void   return   new   this   base
int     float    string    bool     true   false    null
if      else     switch    case     for    foreach  while break  continue
```

## 보기 좋게 지키는 것

오류는 나지 않지만 모두가 따르는 약속이다.

| 대상 | 표기 | 예시 |
|---|---|---|
| 클래스, 함수, 프로퍼티 | 단어마다 대문자로 시작 | `PlayerMove`, `TakeDamage` |
| 변수, 매개변수 | 첫 단어만 소문자 | `moveSpeed`, `damage` |
| 고정값 `const` | 단어마다 대문자로 시작 | `MaxLevel` |
| 인터페이스 | `I`로 시작 | `IDamageable` |
| 참/거짓 | `is`, `has`, `can`으로 시작 | `isDead` |

표기만 봐도 무엇인지 알 수 있다. `Attack`은 함수, `attack`은 값이다.

## 파일 이름

**파일 이름과 클래스 이름을 똑같이** 짓는다. `PlayerMove.cs` 안에는 `class PlayerMove`가 있어야 한다.

Unity에서 파일 이름을 바꾸면 코드의 클래스 이름도 직접 바꾼다.

## 좋은 이름과 나쁜 이름

| 나쁜 이름 | 좋은 이름 | 이유 |
|---|---|---|
| `a`, `temp2` | `coinCount` | 무엇이 들어 있는지 알 수 있다 |
| `time` | `spawnInterval` | 무슨 시간인지 알 수 있다 |
| `Do()` | `OpenDoor()` | 무슨 일을 하는지 알 수 있다 |
| `flag` | `isOpen` | 참일 때의 뜻을 알 수 있다 |

## 이름을 한꺼번에 바꾸기

1. Visual Studio에서 바꿀 이름을 누른다.
2. **Ctrl+R, Ctrl+R**을 차례로 누른다. (VS Code는 **F2**)
3. 새 이름을 적고 Enter를 누른다. 쓰인 곳이 모두 바뀐다.

`[SerializeField]` 변수의 이름을 바꾸면 Inspector에 넣은 값이 사라진다. 아래처럼 이전 이름을 적으면 유지된다.

```csharp file
using UnityEngine;
using UnityEngine.Serialization;

public class RenameExample : MonoBehaviour
{
    [FormerlySerializedAs("spd")]
    [SerializeField] private float moveSpeed = 5f;
}
```

## 관련 페이지

[코드 작성 규칙](rule-code.html), [C# 단어 사전](dict-word.html)
