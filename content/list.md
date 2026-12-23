# 배열과 리스트
> 같은 자료형의 데이터를 여러 개 묶어 관리하는 것.

## 뜻

- **배열**: 개수가 정해진 묶음. 만든 뒤에는 개수를 바꿀 수 없다.
- **리스트**: 개수를 바꿀 수 있는 묶음. 실행 중에 넣고 뺄 수 있다.

## 주로 쓰는 곳

| 상황 | 선택 |
|---|---|
| 스테이지별 목표 점수처럼 개수가 고정됨 | 배열 |
| 가방 속 아이템처럼 늘고 줄어듦 | 리스트 |

어느 쪽인지 모르겠으면 리스트를 쓴다.

## 작성 방법

### 배열

```csharp
int[] goalScores = { 10, 20, 30 };

Debug.Log(goalScores[0]);       // 10
Debug.Log(goalScores.Length);   // 3 (개수)
```

`[ ]` 안의 숫자는 몇 번째인지 나타내며 **0부터 시작**한다. 이 숫자를 **인덱스**라고 한다.

### 리스트

파일 맨 위에 `using System.Collections.Generic;`이 필요하다.

```csharp
List<string> items = new List<string>();

items.Add("포션");       // 넣기
items.Add("열쇠");
items.Remove("포션");    // 빼기

Debug.Log(items.Count);              // 1 (개수)
Debug.Log(items[0]);                 // 열쇠
Debug.Log(items.Contains("열쇠"));   // True (들어 있는지)
```

`< >` 안에는 넣을 데이터의 자료형을 적는다.

### 하나씩 모두 꺼내기

```csharp
List<string> items = new List<string> { "포션", "열쇠", "지도" };

foreach (string item in items)
{
    Debug.Log(item);
}
// 출력: 포션, 열쇠, 지도
```

`foreach`는 묶음에 든 것을 처음부터 끝까지 하나씩 꺼내는 반복문이다.

## 주의할 점

- 데이터가 3개면 마지막 인덱스는 2다. `[3]`을 쓰면 실행 중에 "범위를 벗어났다"는 오류가 난다.
- 개수를 셀 때 배열은 `Length`, 리스트는 `Count`를 쓴다.
- `foreach`로 꺼내는 도중에 그 리스트에서 넣거나 빼면 오류가 난다.

## 직접 해보기

마지막 예제에 `items.Add("코인");`을 넣고 다시 실행한다. `foreach`는 고치지 않아도 네 개가 모두 출력된다.
