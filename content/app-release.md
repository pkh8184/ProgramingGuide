# 출시 준비
> 광고와 결제를 고르고, Google Play에 올리기 전에 확인한다.

## 출시 순서

1. Google Play Console 개발자 계정을 만든다. 등록비를 한 번 낸다.
2. 앱을 만들고 설명, 그림, 개인정보처리방침 주소를 넣는다.
3. 서명한 AAB를 **내부 테스트**에 올려 내 휴대폰에서 확인한다.
4. **비공개 테스트**를 진행한다.
5. 프로덕션(정식 출시)을 신청한다.

## 스토어 조건

2026년 12월에 확인한 내용이다. 자주 바뀌므로 출시 전에 공식 안내를 다시 본다.

| 조건 | 내용 |
|---|---|
| [Target API Level](https://support.google.com/googleplay/android-developer/answer/11926878) | 새 앱과 업데이트는 36(안드로이드 16) 이상. 해마다 올라간다 |
| [비공개 테스트](https://support.google.com/googleplay/android-developer/answer/14151465) | 2023년 11월 13일 이후 만든 개인 계정은 12명 이상이 14일 연속 참여 |

테스트할 사람을 모으는 데 시간이 걸린다. 게임이 완성되기 전에 미리 알아본다.

## 돈 버는 방법 비교

| 방법 | 어울리는 게임 | 장점 | 단점 |
|---|---|---|---|
| 보상형 광고 | 부활, 두 배 보상 | 원하는 사람만 봐서 거부감이 적다 | 줄 보상이 필요하다 |
| 전면 광고 | 한 판이 짧은 게임 | 넣기 쉽다 | 자주 나오면 지운다 |
| 배너 광고 | 퍼즐, 도구 | 계속 보인다 | 수익이 적고 화면을 가린다 |
| 앱 안 결제 | 오래 하는 게임 | 사용자당 수익이 크다 | 구현과 관리가 어렵다 |
| 유료 앱 | 완성도 높은 게임 | 단순하다 | 내려받는 사람이 적다 |

처음에는 **보상형 광고 하나**로 시작한다.

## 광고 넣을 때

| 할 일 | 이유 |
|---|---|
| 개발 중에는 **시험용 광고 ID**를 쓴다 | 내 광고를 직접 누르면 계정이 정지될 수 있다 |
| 보상은 광고사가 "끝까지 봤다"고 알려 줄 때 준다 | 중간에 닫은 경우를 거른다 |
| 광고가 없을 때를 처리한다 | 인터넷이 없으면 광고도 없다 |
| 게임 조작 중에 띄우지 않는다 | 실수로 누르게 하면 정책 위반이다 |

광고 회사가 바뀌어도 게임 코드를 고치지 않게, 광고 부분을 인터페이스로 나눈다.

```csharp file
using System;
using UnityEngine;

public interface IRewardAd
{
    bool IsReady { get; }
    void Show(Action onReward);
}

// 광고 SDK를 넣기 전에 쓰는 시험용
public class FakeRewardAd : IRewardAd
{
    public bool IsReady => true;

    public void Show(Action onReward)
    {
        Debug.Log("광고를 본 것으로 처리");
        onReward?.Invoke();
    }
}

public class ReviveButton : MonoBehaviour
{
    private readonly IRewardAd ad = new FakeRewardAd();

    public void Press()
    {
        if (ad.IsReady)
        {
            ad.Show(Revive);
        }
        else
        {
            Debug.Log("지금은 광고가 없음");
        }
    }

    private void Revive()
    {
        Debug.Log("부활");
    }
}
```

실제 광고 SDK의 코드는 회사와 버전마다 달라 여기에 적지 않는다. 그 회사의 Unity 설치 안내를 따른다.

## 결제 넣을 때

- Google Play에서 게임 안 상품을 팔 때는 원칙적으로 Google Play 결제를 쓴다. Unity에서는 **In-App Purchasing** 패키지로 연결한다.
- 상품을 준 뒤에 구매를 확정한다. 중간에 앱이 꺼져도 다시 받을 수 있어야 한다.
- 비싼 상품은 영수증을 서버에서 확인한다.

## 올리기 전 확인

- [ ] Development Build를 껐다.
- [ ] 시험용 광고를 실제 광고로 바꿨다.
- [ ] Bundle Version Code를 올렸다.
- [ ] 서명 키와 비밀번호를 백업했다.
- [ ] 전화가 오거나 홈으로 나가도 저장된다.
- [ ] 뒤로 가기가 모든 화면에서 동작한다.
- [ ] 노치가 있는 휴대폰과 작은 휴대폰에서 확인했다.
- [ ] 인터넷을 끄고도 멈추지 않는다.
- [ ] 그림, 소리, 글꼴의 사용 허가를 확인했다.
- [ ] 개인정보처리방침과 데이터 보안 항목을 채웠다.

## 관련 페이지

[안드로이드 빌드](app-build.html), [앱의 상태](app-state.html), [메모리](perf-memory.html)
