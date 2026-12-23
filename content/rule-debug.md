# 문제 해결 규칙
> 되지 않을 때 추측하지 않고 원인을 좁혀 가는 순서.

## 순서

1. **Console을 본다.** 맨 위의 빨간 오류부터 고친다. [자주 나오는 오류](errors.html)에서 번호를 찾는다.
2. **언제부터 안 됐는지 떠올린다.** 마지막으로 바꾼 것이 가장 의심스럽다.
3. **어디까지 되는지 확인한다.** `Debug.Log`를 넣어 실행되는 곳과 안 되는 곳의 경계를 찾는다.
4. **값을 출력한다.** 생각한 값과 실제 값이 다른 곳이 원인이다.
5. **하나만 바꾸고 다시 확인한다.**

## 어디까지 되는지 확인하는 예

코인을 먹어도 점수가 오르지 않는 상황이다.

```csharp file
using UnityEngine;

public class CoinDebug : MonoBehaviour
{
    private void OnTriggerEnter2D(Collider2D other)
    {
        Debug.Log("1. 닿음: " + other.name + ", 태그: " + other.tag, this);

        if (other.CompareTag("Player"))
        {
            Debug.Log("2. 플레이어 확인");
        }
    }
}
```

| 출력 결과 | 원인이 있는 곳 |
|---|---|
| 아무것도 안 나옴 | 충돌 설정. Collider, Rigidbody, Is Trigger |
| 1만 나옴 | 태그. 출력된 태그를 확인한다 |
| 둘 다 나옴 | 그다음 점수 코드 |

## 도구 비교

| 도구 | 장점 | 추천 상황 |
|---|---|---|
| `Debug.Log` | 가장 간단하다 | 실행 여부, 값 확인 |
| 중단점 | 그 줄에서 멈추고 모든 값을 본다 | 값이 어디서 바뀌는지 모를 때 |
| Inspector의 Debug 모드 | `private` 값도 보인다 | 실행 중에 값의 변화를 볼 때 |
| Gizmos | 범위를 화면에 그린다 | 감지 범위, 공격 범위 |
| Profiler | 무엇이 느린지 보여 준다 | 게임이 끊길 때 |

- **중단점**: Visual Studio에서 줄 번호 왼쪽을 누르고 **Attach to Unity**를 누른 뒤 Unity에서 실행한다.
- **Debug 모드**: Inspector 오른쪽 위의 점 세 개를 누르고 **Debug**를 고른다.
- **Profiler**: 메뉴에서 **Window > Analysis > Profiler**를 연다.

## 질문하는 방법

혼자 해결되지 않아 다른 사람이나 AI에게 물을 때는 네 가지를 함께 적는다.

1. 하려던 것
2. 실제로 일어난 일
3. 오류 문구 전체
4. 관련된 코드 전체와 Inspector 화면

"안 돼요"만 적으면 답하는 쪽도 추측할 수밖에 없다.
